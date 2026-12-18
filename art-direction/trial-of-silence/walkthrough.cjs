const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const os = require("node:os");
const { pathToFileURL } = require("node:url");

async function run() {
  const browser = await chromium.launch(process.argv.includes("--edge") ? { channel: "msedge" } : {});
  try {
    for (const [width, height] of [[1366, 768], [1600, 900]]) {
      const page = await browser.newPage({ viewport: { width, height }, offline: true });
      page.setDefaultTimeout(3000);
      const errors = [];
      page.on("pageerror", error => errors.push(error));
      await page.goto(pathToFileURL(path.join(__dirname, "index.html")).href);
      const el = selector => page.locator(selector);
      const click = selector => el(selector).click();
      const key = shortcut => page.keyboard.press(shortcut);
      const text = selector => el(selector).innerText();
      const shot = async name => {
        if (process.argv.includes("--screenshots")) {
          await page.screenshot({ path: path.join(os.tmpdir(), "asterfall-" + width + "-" + name + ".png") });
        }
      };
      const original = "If they hear their name called by the echoes (the wind moving through the armor), they must not flinch or turn.";
      const proposal = "If the echoes call their name, they may flinch, but they must not turn.";
      const trial = "#Agents [data-chat=Lorekeeper5]";
      const field = "#editor .cm-content";
      const heading = ".md-heading:has-text('The Trial of Silence')";
      const current = () => text("#Agents [data-chat]:has(b) span");
      const riteText = () => text(field);
      async function checkPreview() {
        assert.equal(await el("#tools > *").count(), 1);
        assert.equal(await text("#tools"), "Save");
        assert.equal(await el("#jump, #edit, #format, footer").count(), 0);
        assert.equal(await text(".md-bold"), "rusted helm");
        assert.equal(await text(".md-italic"), "First Emperor");
        await click(".md-bold");
        await el(".md-syntax").first().waitFor();
        assert.equal(await text(".md-bold"), "**rusted helm**");
        assert.equal(await text(".md-italic"), "First Emperor");
        await shot("bold");
        await click(".md-italic");
        assert.equal(await text(".md-italic"), "*First Emperor*");
        assert.equal(await text(".md-bold"), "rusted helm");
        await click(".md-h2:has-text('The last warden')");
        assert.match(await text(".md-h2:has-text('The last warden')"), /^## The last warden/);
        await key("End");
        await page.keyboard.type("?");
        assert.equal(await text("#records .dirty"), "Unsaved");
        assert.ok(await el("#help").isHidden());
        await key("Control+z");
        assert.ok(await el("#save").isDisabled());
        await key("Alt+r");
        await el(".md-syntax").first().waitFor({ state: "hidden" });
        await click(".md-italic");
        await key("Control+a");
        await page.keyboard.type("**one** / *two* and [three](local.md)");
        await key("Home");
        assert.equal(await text(".md-bold"), "**one**");
        assert.equal(await text(".md-link"), "three");
        await key("End");
        assert.equal(await text(".md-bold"), "one");
        assert.equal(await text(".md-link"), "[three](local.md)");
        await click("#reset");
        await click("#restart");
        await click("#records [data-record=varrick]");
      }
      async function checkRecordMarkdown() {
        await click(".md-h1");
        assert.equal(await text(".md-h1"), "# High Warden Varrick");
        await key("End");
        await page.keyboard.type(" II");
        assert.equal(await text("#tree [data-record=varrick] span"), "High Warden Varrick II");
        assert.equal(await text("#records [data-record=varrick] span"), "High Warden Varrick II");
        assert.equal(await text("#records .dirty"), "Unsaved");
        await key("Control+End");
        await shot("links");
        await key("ArrowUp");
        await key("ArrowUp");
        await key("End");
        assert.equal(await text(".md-link[data-target=order]"), "[The Ashen Order](order.md)");
        await key("ArrowLeft");
        assert.equal(await text(".md-link[data-target=order]"), "[The Ashen Order](order.md)");
        await click(".md-link[data-target=order]");
        assert.equal(await text(".md-link[data-target=order]"), "[The Ashen Order](order.md)");
        await key("Home");
        await key("Shift+End");
        await page.keyboard.type("- [The old hall](hall.md)");
        await key("Control+s");
        assert.ok(await el("#save").isDisabled());
        await key("Control+Enter");
        assert.equal(await text(".md-h1"), "Hall of Whispers");
        await click("#records [data-close=varrick]");
        await el("#search").fill("Varrick II");
        await click("#tree [data-record=varrick]");
        assert.equal(await text("#records [aria-pressed=true] span"), "High Warden Varrick II");
        assert.equal(await text(".md-link[data-target=hall]"), "The old hall");
        assert.equal(await el(".md-link[data-target=order]").count(), 0);
        await click(".md-link[data-target=oakhaven]");
        assert.equal(await text(".md-h1"), "Oakhaven");
        const back = el(".md-link[data-target=varrick]");
        assert.match(await back.getAttribute("title"), /Varrick II/);
        await back.click({modifiers:["Control"]});
        await key("Control+e");
        await key("Control+Home");
        await key("Alt+r");
        await el(".md-h1 .md-syntax").waitFor({ state: "hidden" });
        assert.equal(await text(".md-h1"), "High Warden Varrick II");
        await click("#reset");
        await click("#restart");
        await key("Control+e");
        await key("Control+End");
        assert.equal(await text(".md-link[data-target=order]"), "The Ashen Order");
        await key("Control+Home");
        await click("#records [data-record=varrick]");
        await el(".md-h1 .md-syntax").waitFor({ state: "hidden" });
      }
      async function checkStart() {
        assert.equal(await text(".md-h1"), "High Warden Varrick");
        assert.equal(await el("#records .tab").count(), 2);
        assert.equal(await el("#records [data-record=oakhaven]").count(), 1);
        assert.match(await current(), /The ruins of Oakhaven/);
        assert.equal(await el("#tree button").count(), 30);
        assert.equal(await el("#Agents .agent").count(), 4);
        assert.equal(await el("#Agents [data-chat]").count(), 20);
        assert.equal(await el(trial).count(), 0);
        assert.equal(await el("#discussions .tab").count(), 1);
        assert.equal(await el("#reply").inputValue(), "");
      }
      async function recover() {
        await key("/");
        await page.keyboard.type("ashen order");
        await key("Enter");
        assert.equal(await text(".md-h1"), "The Ashen Order");
        assert.equal(await el("#tree [aria-pressed=true]").count(), 1);
        await el(heading).scrollIntoViewIfNeeded();
        await el(".cm-line:has-text('If they hear their name')").scrollIntoViewIfNeeded();
        assert.ok((await riteText()).includes(original));
        const pos = await el("article").evaluate(node => node.scrollTop);
        assert.ok(pos > 0);
        await key("Alt+a");
        await click("[data-expand=Lorekeeper]");
        assert.equal(await el(".agent:first-child [data-chat]").count(), 8);
        assert.equal(await el(".agent:first-child [data-chat]").nth(5).getAttribute("data-chat"), "Lorekeeper5");
        await click(trial);
        await click(trial);
        assert.equal(await el("#discussions [data-chat=Lorekeeper5]").count(), 1);
        assert.match(await current(), /The ruins of Oakhaven/);
        assert.ok(await el("#warning").isVisible());
        assert.equal(await el(".message").count(), 14);
        assert.ok(await el("#messages").evaluate(n => n.scrollTop > 0 && Math.abs(n.scrollTop + n.clientHeight - n.scrollHeight) <= 1));
        assert.equal(await el("article").evaluate(node => node.scrollTop), pos);
        const review = await text(".review");
        assert.ok(review.includes(original) && review.includes(proposal) && review.includes("Which of those"));
        assert.ok(await el(".review").evaluate(n => n.getBoundingClientRect().top >= n.parentNode.parentNode.getBoundingClientRect().top));
        await shot("review");
      }
      await shot("start");
      await checkPreview();
      await checkRecordMarkdown();
      await checkStart();
      await recover();
      await click("#accept");
      assert.ok((await riteText()).includes(proposal));
      assert.match(await text("#outcome"), /Accepted/);
      assert.equal(await text("#records .dirty"), "Unsaved");
      assert.ok(await el(field).evaluate(n => n === document.activeElement));
      await page.keyboard.type(" The hall falls still.");
      await key("Control+s");
      assert.ok(await el("#save").isDisabled());
      await click("#records [data-close=order]");
      await click("nav button:text('Annals')");
      await click("#tree [data-record=order]");
      assert.ok((await riteText()).includes(proposal + " The hall falls still."));
      await el("#search").fill("Elin");
      await click("#tree [data-record=elin]");
      await click(field);
      await key("Control+a");
      await page.keyboard.type("# Elin");
      await key("Enter");
      await key("Enter");
      await page.keyboard.type("A **new note**. / *Another*.");
      await click("#save");
      assert.equal(await el("#status").textContent(), "Draft");
      await click("#records [data-close=elin]");
      await click("#tree [data-record=elin]");
      assert.equal(await text(".md-bold"), "new note");
      assert.equal(await text(".md-italic"), "Another");
      assert.equal(await el("#status").textContent(), "Draft");
      await click("#reset");
      await click("#restart");
      await checkStart();
      await recover();
      await click("#reject");
      assert.match(await text("#outcome"), /Rejected/);
      assert.ok(await el("#save").isDisabled());
      assert.ok((await riteText()).includes(original));
      const draft = "What if Iven turns?";
      await key("Alt+r");
      await page.keyboard.type(draft);
      const handle = await el("#split").boundingBox();
      await page.mouse.move(handle.x + 3, handle.y + 30);
      await page.mouse.down();
      await page.mouse.move(handle.x - 55, handle.y + 30);
      await page.mouse.up();
      assert.ok((await el("#split").boundingBox()).x < handle.x - 40);
      await key("Control+b");
      assert.ok(await el("#sidebar").isHidden());
      await key("Control+b");
      assert.ok(await el("#sidebar").isVisible());
      await page.setViewportSize({width: 970, height: 730});
      await el("#sidebar").waitFor({state:"hidden"});
      await page.setViewportSize({width, height});
      await el("#sidebar").waitFor({state:"visible"});
      assert.ok(await el("#reply").evaluate(n => n === document.activeElement && n.matches(":focus-visible")));
      assert.equal(await el("#reply").inputValue(), draft);
      assert.ok(await el(heading).evaluate(n => {
        const top = n.getBoundingClientRect().top - n.closest("article").getBoundingClientRect().top;
        return Math.abs(top) < 6;
      }));
      await key("Control+Enter");
      assert.match(await current(), /The Trial of Silence/);
      await click("#discussions [data-close=Lorekeeper5]");
      await click(trial);
      assert.ok((await text("#messages")).includes(draft));
      await click("#Agents [data-new=Weaver]");
      assert.equal(await el(".message").count(), 0);
      assert.match(await current(), /The Trial of Silence/);
      await click("#reset");
      await click("#restart");
      await checkStart();
      await recover();
      await el(".cm-line:has-text('If they hear their name')").click({position: {x: 65, y: 12}});
      await page.keyboard.type(" revised ");
      const revised = await riteText();
      assert.ok(await el("#accept").isDisabled());
      await click("#reject");
      assert.equal(await riteText(), revised);


      // Use only the keyboard from a fresh start. Follow actual tab order
      // so hidden controls or focus traps fail this run.
      await page.reload();
      async function tabTo(selector, reverse = false) {
        for (let i = 0; i < 30; i++) {
          if (await el(selector + ":focus-visible").count()) return;
          await key(reverse ? "Shift+Tab" : "Tab");
        }
        throw new Error("Could not reach " + selector);
      }
      await key("/");
      await page.keyboard.type("Ashen Order");
      await key("Enter");
      await tabTo(field);
      await key("PageDown");
      await key("Alt+a");
      await tabTo("[data-expand=Lorekeeper]");
      await key("Enter");
      await tabTo(trial);
      await key("Enter");
      await tabTo("#accept");
      await key("Enter");
      assert.ok((await riteText()).includes(proposal));
      await tabTo(field);
      await page.keyboard.type(" A final bell.");
      await key("Control+s");
      assert.match(await riteText(), /A final bell/);
      assert.ok(await el("#save").isDisabled());
      await key("Alt+r");
      await page.keyboard.type("One more question.");
      await tabTo("#split", true);
      const initialWidth = await el("#split").getAttribute("aria-valuenow");
      await key("ArrowRight");
      assert.ok(Number(await el("#split").getAttribute("aria-valuenow")) < Number(initialWidth));
      await key("Alt+r");
      await key("Control+Enter");
      assert.match(await current(), /The Trial of Silence/);
      assert.match(await text("#messages"), /One more question/);

      // Older entries stay reachable after enough new conversations.
      for (let i = 0; i < 5; i++) await click("#Agents [data-new=Lorekeeper]");
      assert.equal(await el(".agent:first-child [data-chat]").count(), 10);
      await click("[data-page=Lorekeeper]");
      assert.equal(await el(".agent:first-child [data-chat]").count(), 3);
      await click("[data-page=Lorekeeper]");
      await click("[data-expand=Lorekeeper]");
      assert.equal(await el(".agent:first-child [data-chat]").count(), 5);
      assert.deepEqual(errors, []);
      console.log(width + " × " + height + " passed");
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
