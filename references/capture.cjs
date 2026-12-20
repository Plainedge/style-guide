// Maintainer tool. The reference files themselves work without Node or Playwright.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { mkdirSync, writeFileSync } = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const root = path.resolve(__dirname, "..");
const desk = pathToFileURL(path.join(root, "index.html")).href;

async function exportArt(page) {
  // Take the same paths and framing as the gallery. Resolve its local <use>
  // references so each landmark works when copied into another project.
  const assets = await page.evaluate(() => {
    function serialize(svg) {
      svg.removeAttribute("aria-hidden");
      if (svg.querySelector("use")) throw Error("Unresolved SVG reference");
      return new XMLSerializer().serializeToString(svg) + "\n";
    }
    const icons = Object.keys(paths).map(name => {
      const template = document.createElement("template");
      template.innerHTML = icon(name);
      return [name, serialize(template.content.firstElementChild)];
    });
    const drawings = Array.from(document.querySelectorAll("#landmarkList svg"), source => {
      const svg = source.cloneNode(true);
      const use = svg.querySelector("use");
      const id = use.getAttribute("href");
      const art = document.querySelector(id).cloneNode(true);
      art.removeAttribute("id");
      if (use.hasAttribute("transform")) art.setAttribute("transform", use.getAttribute("transform"));
      use.replaceWith(art);
      svg.setAttribute("width", "44");
      svg.setAttribute("height", "40");
      return [id.slice(1), serialize(svg)];
    });
    return { icons, landmarks: drawings };
  });
  for (const [group, files] of Object.entries(assets)) {
    assert.ok(files.length > 0);
    const dir = path.join(root, "assets", group);
    mkdirSync(dir, { recursive: true });
    for (const [name, svg] of files) {
      assert.match(name, /^[a-z]+$/i);
      writeFileSync(path.join(dir, name + ".svg"), svg);
    }
    await page.evaluate(async files => {
      for (const [name, svg] of files) {
        const img = new Image();
        img.src = "data:image/svg+xml," + encodeURIComponent(svg);
        await img.decode();
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        const pixels = ctx.getImageData(0, 0, img.width, img.height);
        if (!pixels.data.some(value => value)) throw Error("Empty SVG: " + name);
      }
    }, files);
    console.log(group, files.length);
  }
}

async function capture(browser) {
  const page = await browser.newPage({
    offline: true, viewport: { width: 1600, height: 900 }, reducedMotion: "reduce"
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("requestfailed", request => errors.push(request.url()));
  async function save(name) {
    await page.mouse.move(0, 0);
    await page.screenshot({ path: path.join(__dirname, name + ".png"), animations: "disabled" });
  }

  await page.goto(desk + "#desk");
  await page.locator("#editor .md-h1").waitFor();
  await exportArt(page);
  await save("desk");
  await page.fill("#search", "Ashen Order");
  await page.press("#search", "Enter");
  await page.locator("#editor .md-heading", { hasText: "The Trial of Silence" }).scrollIntoViewIfNeeded();
  await page.keyboard.press("Alt+a");
  await page.click("#Agents [data-expand=Lorekeeper]");
  await page.click("#Agents [data-chat=Lorekeeper5]");
  await page.locator("#note #accept").waitFor();
  await save("review");

  const sections = await page.locator(".specimens > section").evaluateAll(nodes => nodes.map(n => n.id));
  for (const id of sections) {
    await page.setViewportSize({ width: 1600, height: id === "artwork" ? 1050 : 900 });
    await page.goto(desk + "#components/" + id);
    await page.locator("#" + id).waitFor();
    if (id === "settings") await page.selectOption("#route-frost", "−10 °C");
    if (id === "ledger") await page.selectOption("#portFilter", "Salt Gate");
    if (id === "chronicle") {
      const figure = page.locator("#storyText figure").first();
      await figure.scrollIntoViewIfNeeded();
      await figure.locator("img").evaluate(img => img.decode());
    }
    await save(id);
  }
  assert.deepEqual(errors, []);
  console.log("Screenshots", sections.length + 2);
}

(async () => {
  const browser = await chromium.launch(process.argv.includes("--edge") ? { channel: "msedge" } : {});
  try {
    await capture(browser);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
