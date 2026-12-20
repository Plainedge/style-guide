const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const os = require("node:os");
const { pathToFileURL } = require("node:url");

async function run() {
  const browser = await chromium.launch(process.argv.includes("--edge") ? { channel: "msedge" } : {});
  try {
    const directions = ["folio", "register", "survey"];
    const sizes = [[1366, 768], [1600, 900]];
    for (const [direction, width, height] of directions.flatMap(d => sizes.map(size => [d, ...size]))) {
      const page = await browser.newPage({ viewport: { width, height }, offline: true });
      page.setDefaultTimeout(3000);
      const errors = [];
      page.on("pageerror", error => errors.push(error));
      await page.goto(pathToFileURL(path.join(__dirname, "index.html")).href + "#" + direction);
      const el = selector => page.locator(selector);
      const click = selector => el(selector).click();
      const key = shortcut => page.keyboard.press(shortcut);
      const text = selector => el(selector).innerText();
      const shot = async name => {
        if (process.argv.includes("--screenshots")) {
          await page.screenshot({ path: path.join(os.tmpdir(), "asterfall-" + direction + "-" + width + "-" + name + ".png") });
        }
      };
      const original = "If they hear their name called by the echoes (the wind moving through the armor), they must not flinch or turn.";
      const proposal = "If the echoes call their name, they may flinch, but they must not turn.";
      const trial = "#Agents [data-chat=Lorekeeper5]";
      const field = "#editor .cm-content";
      const heading = ".md-heading:has-text('The Trial of Silence')";
      const current = () => text("#Agents [data-chat]:has(b) span");
      const riteText = () => text(field);
      const navigation = direction === "survey" ? "#surveyNavigation" : "#navigation";
      async function checkSurveyLayout() {
        const record = await el("#document").boundingBox();
        const chat = await el("#chat").boundingBox();
        assert.ok(record.x + record.width < chat.x);
        assert.equal(record.y, chat.y);
        assert.equal(record.height, chat.height);
        const status = await el("#status").boundingBox();
        const save = await el("#save").boundingBox();
        assert.ok(Math.abs(status.y + status.height / 2 - save.y - save.height / 2) < 3);
        assert.ok(save.x > record.x + record.width / 2);
        assert.ok(save.y + save.height <= (await el("article").boundingBox()).y);
        assert.equal(await el("#document > article + #tools").count(), 0);
        assert.equal(await el(".tab button:first-child svg:visible").count(), await el(".tab").count());
      }
      async function checkRoundTrip(selector) {
        const points = await el(selector).evaluate(async trail => {
          const map = trail.ownerSVGElement;
          const bounds = map.getBoundingClientRect();
          const walker = map.querySelector(".traveller");
          const [trip] = walker.getAnimations();
          trip.pause();
          if (trail.id === "surveyTrail") {
            const stop = stops.find(s => s.current.x.baseVal.value === 421);
            for (const back of [false, true]) {
              for (const seconds of [-1, 0, 2.25, 4.5, 5.5]) {
                const time = (stop.arrival + seconds) * 1000;
                trip.currentTime = back ? 2 * trip.effect.getTiming().duration - time : time;
                const distance = parseFloat(getComputedStyle(walker).getPropertyValue("--trail-position")) / 100 * trail.getTotalLength();
                const pixels = (distance - stop.distance) * trail.getScreenCTM().a;
                const expected = seconds < 0 ? -16.2 : seconds > 4.5 ? 16.2 : 0;
                if (Math.abs(pixels - expected) > .1) throw Error("Unexpected speed or pause at the tower");
              }
            }
          }
          const samples = [];
          for (const leg of [0, .5, 1, 1.5, 2]) {
            trip.currentTime = leg * trip.effect.getTiming().duration;
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            const { e: x, f: y } = walker.getScreenCTM();
            const fraction = parseFloat(getComputedStyle(walker).offsetDistance) / 100;
            const point = trail.getPointAtLength(fraction * trail.getTotalLength()).matrixTransform(trail.getScreenCTM());
            samples.push({ x: (x - bounds.x) / bounds.width, error: Math.hypot(x - point.x, y - point.y) });
          }
          trip.play();
          return samples;
        });
        assert.ok(points.every(p => p.x > 0 && p.x < 1 && p.error < 1), selector + " walker left the map or trail");
        assert.ok(points[2].x - points[0].x > .5);
        assert.ok(Math.abs(points[1].x - points[3].x) < .01 && Math.abs(points[0].x - points[4].x) < .01);
      }
      async function checkWalker() {
        const [step, held, stride, rest, breath, returning] = await el("#surveyChart .traveller").evaluate(async walker => {
          const [trip] = walker.getAnimations();
          trip.pause();
          const tower = stops.find(s => s.current.x.baseVal.value === 421);
          const poses = [];
          const arrival = tower.arrival * 1000;
          const reverse = 2 * trip.effect.getTiming().duration - (arrival + 5500);
          for (const time of [1010, 1150, 1170, arrival + 300, arrival + 4000, reverse]) {
            trip.currentTime = time;
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            poses.push({
              position: getComputedStyle(walker).offsetDistance,
              visit: tower.current.style.getPropertyValue("--visit"),
              active: document.querySelectorAll('#surveyStops use[style*="--visit"]').length,
              legs: walker.querySelector(".legs").getAttribute("d"),
              staff: walker.querySelector(".staff").getAttribute("d"),
              body: walker.querySelector(".body").getAttribute("transform"),
              facing: Math.sign(walker.querySelector(".walker").getScreenCTM().a)
            });
          }
          return poses;
        });
        assert.deepEqual(step, held);
        assert.notEqual(step.position, stride.position);
        assert.notEqual(step.legs, stride.legs);
        assert.notEqual(step.staff, stride.staff);
        assert.equal(rest.legs, breath.legs);
        assert.notEqual(rest.body, breath.body);
        assert.equal(stride.active, 0);
        assert.equal(rest.active, 1);
        assert.ok(+rest.visit > 0 && +breath.visit > +rest.visit);
        assert.equal(returning.active, 0);
        assert.equal(step.facing, 1);
        assert.equal(returning.facing, -1);
      }
      async function checkLandmarks() {
        const symbols = await page.evaluate(() => landmarks.map(id => document.querySelector("#surveyChart defs " + id)?.id));
        assert.deepEqual(new Set(symbols), new Set([
          "keep", "village", "ruin", "smithy", "cave", "inn", "wizardTower", "windmill", "shrine",
          "watermill", "druidGrove", "watchtower", "caravanCamp", "monastery", "graveyard", "standingStones"
        ]));
        assert.equal(await el("#surveyChart > svg > #stoneBridge").count(), 1);
        const seek = async (x, units) => {
          const distance = await el("#surveyChart .traveller").evaluate((walker, [x, units]) => {
            const stop = stops.find(s => s.current.x.baseVal.value === x);
            const [trip] = walker.getAnimations();
            trip.pause();
            const travel = units * surveyTrail.getScreenCTM().a / 16.2;
            const between = stops.filter(s => s.arrival !== undefined &&
              (s.distance - stop.distance) / units > 0 && (s.distance - stop.distance) / units < 1);
            const seconds = stop.arrival + (units > 0 ? 4.5 : 0) + travel + Math.sign(units) * between.length * 4.5;
            trip.currentTime = units > 0 ? seconds * 1000 : 2 * trip.effect.getTiming().duration - seconds * 1000;
            return stop.distance + units;
          }, [x, units]);
          await page.waitForFunction(d => Math.abs(lastDistance - d) < .1, distance);
        };
        const tower = '#surveyStops use[x="421"]';
        const active = tower + ":not([opacity])";
        const camp = el('#surveyStops use[x="596"]:not([opacity])');
        // Pause at the middle of the bridge before comparing the neighboring artwork.
        const crossing = await page.evaluate(() => {
          const tower = stops.find(s => s.current.x.baseVal.value === 421);
          return trailDistance(466, surveyTrail.getTotalLength()) - tower.distance;
        });
        await seek(421, crossing);
        assert.ok(await page.evaluate(() => Math.abs(surveyTrail.getPointAtLength(lastDistance).y - 16.25) < .1));
        const before = await camp.screenshot();
        // Straddle the 304-unit clearance by more than one 6 FPS frame.
        await seek(421, 302);
        await page.waitForSelector('#surveyStops use[x="284"]:not([opacity]):not([href="#windmill"])');
        assert.equal(await el(active).getAttribute("href"), "#wizardTower");
        await seek(421, 306);
        await page.waitForFunction(s => document.querySelector(s).getAttribute("href") !== "#wizardTower", active);
        await page.waitForFunction(s => [...document.querySelectorAll(s)].every(n => {
          const opacity = Number(getComputedStyle(n).opacity);
          return opacity > 0 && opacity < 1;
        }), tower);
        assert.equal(await el(active).evaluate(n => n.getAnimations()[0].effect.getTiming().duration), 2250);
        assert.ok(before.equals(await camp.screenshot()), "Fading a landmark blurred the neighboring camp");
        await el(active).evaluate(n => Promise.all(n.getAnimations().map(a => a.finished)));
        // The camp has enough trail to its left even on the narrower map.
        await seek(596, -302);
        assert.equal(await camp.getAttribute("href"), "#caravanCamp");
        await seek(596, -306);
        await page.waitForSelector('#surveyStops use[x="596"]:not([opacity]):not([href="#caravanCamp"])');
      }
      async function checkResponseWalk(selector) {
        const samples = await el(selector).evaluate(async indicator => {
          const svg = indicator.querySelector("svg");
          const scenery = svg.querySelector(".scenery");
          const walker = svg.querySelector(".walker");
          const banner = document.querySelector("#surveyChart .walker");
          const sample = () => {
            const box = svg.getBoundingClientRect();
            const person = walker.getScreenCTM();
            return {
              center: person.e - box.left - box.width / 2,
              active: scenery.querySelectorAll('.destination[style*="--visit"]').length,
              ratio: person.a / Math.abs(banner.getScreenCTM().a),
              x: scenery.getScreenCTM().e,
              legs: walker.querySelector(".legs").getAttribute("d")
            };
          };
          const first = sample();
          await new Promise(resolve => new MutationObserver((_, observer) => {
            observer.disconnect();
            resolve();
          }).observe(scenery, { attributes: true }));
          return [first, sample()];
        });
        for (const point of samples) {
          assert.equal(point.active, 0);
          assert.ok(Math.abs(point.center) < .1);
          assert.ok(Math.abs(point.ratio - 1.25) < .01);
        }
        // The path advances 16.2 CSS pixels per second in six steps.
        assert.ok(Math.abs(samples[0].x - samples[1].x - 2.7) < .1);
        assert.notEqual(samples[0].legs, samples[1].legs);
      }
      async function checkResponseStop() {
        await page.waitForFunction(() => {
          const scene = document.querySelector("#walkPreview .scenery");
          const destination = scene.querySelector(".destination").getScreenCTM();
          const walker = document.querySelector("#walkPreview .walker").getScreenCTM();
          return Math.abs(destination.e - walker.e) < .01;
        });
        const sample = () => el("#walkPreview").evaluate(node => ({
          scene: node.querySelector(".scenery").getAttribute("transform"),
          visit: +node.querySelector(".destination").style.getPropertyValue("--visit"),
          active: node.querySelectorAll('.destination[style*="--visit"]').length,
          legs: node.querySelector(".legs").getAttribute("d"),
          body: node.querySelector(".body").getAttribute("transform")
        }));
        // Allow the last step to settle, then check the idle pose.
        await page.waitForTimeout(350);
        const idle = await sample();
        await page.waitForTimeout(350);
        const breathing = await sample();
        assert.equal(breathing.scene, idle.scene);
        assert.equal(breathing.legs, idle.legs);
        assert.notEqual(breathing.body, idle.body);
        assert.equal(idle.active, 1);
        assert.ok(idle.visit > 0 && breathing.visit > idle.visit);
      }
      async function checkSurveyReply() {
        const reply = el("#reply");
        const height = async selector => (await el(selector).boundingBox()).height;
        const initialHeight = await height("form");
        const count = await el(".message").count();
        await reply.click();
        for (const selector of ["form", "#reply"]) {
          assert.equal(await el(selector).evaluate(n => getComputedStyle(n).outlineStyle), "none");
        }
        await key("Enter");
        assert.equal(await reply.inputValue(), "");
        await page.keyboard.type("First line");
        await key("Shift+Enter");
        await page.keyboard.type("Second line");
        assert.equal(await reply.inputValue(), "First line\nSecond line");
        assert.equal(await el(".message").count(), count);
        await key("Enter");
        assert.equal(await el('.message[data-author="You"] p').last().textContent(), "First line\nSecond line");
        assert.equal(await reply.inputValue(), "");
        assert.ok(await el("#reply:focus").count());
        await reply.fill("Could the Order still hold the trial there? ".repeat(6));
        assert.ok(await height("form") > initialHeight);
        assert.ok(await reply.evaluate(n => n.scrollHeight <= n.clientHeight + 1));
        await reply.fill("One more line.\n".repeat(80));
        assert.ok(Math.abs(await height("form") - await height("#chat") / 2) < 1);
        assert.ok(await reply.evaluate(n => n.scrollHeight > n.clientHeight));
        await reply.fill("Short again.");
        assert.equal(await height("form"), initialHeight);
        await key("Enter");
        assert.equal(await height("form"), initialHeight);
      }
      async function checkPreview() {
        assert.equal(await el("#tools button").count(), 1);
        assert.equal(await text("#save"), "Save");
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
        assert.ok(await el("#save").isEnabled());
        if (direction === "survey") await checkSurveyLayout();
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
        await el(heading).evaluate(n => n.scrollIntoView({ block: "center" }));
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
        if (direction === "survey") await checkSurveyLayout();
        assert.ok(await el("#messages").evaluate(n => n.scrollTop > 0 && Math.abs(n.scrollTop + n.clientHeight - n.scrollHeight) <= 1));
        if (direction === "folio") assert.equal(await el("article").evaluate(node => node.scrollTop), pos);
        assert.ok(await el(".cm-line:has-text('If they hear their name')").evaluate(n => {
          const pane = n.closest("article").getBoundingClientRect();
          const rect = n.getBoundingClientRect();
          return rect.top >= pane.top - 1 && rect.bottom <= pane.bottom + 1;
        }), "Opening a correction covered the original passage");
        const review = await text(".review");
        assert.ok(review.includes(original) && review.includes(proposal) && review.includes("Which of those"));
        // The ornamented review slides into place. Measure its resting bounds
        // even when screenshot capture is off and the animation is still running.
        await el(".review").evaluate(n => Promise.all(n.getAnimations().map(a => a.finished)));
        if (await el("body.minimal").count() === 0) await shot("review");
        assert.ok(await el(".review").evaluate(n => {
          const box = n.getBoundingClientRect();
          const pane = n.closest("#messages, #note").getBoundingClientRect();
          return box.top >= pane.top - 1 && box.bottom <= pane.bottom + 1;
        }), "The entire review should fit");
      }
      await shot("start");
      const handleArt = await el("#split").evaluate(n => getComputedStyle(n, "::before").backgroundImage);
      assert.ok(handleArt.includes(direction === "folio" ? "quill.webp" : "gradient"));
      const initialBox = await el("main").boundingBox();
      // Work now extends into the scenery instead of stopping at a frame.
      assert.ok(initialBox.x < width / 10 && initialBox.width > width * .8);
      assert.equal(await el("main").evaluate(n => getComputedStyle(n).backgroundColor), "rgba(0, 0, 0, 0)");
      if (direction === "register") {
        await click('[data-group="Factions"]');
        assert.equal(await el("#tree button").count(), 10);
        await click('[data-group=""]');
      }
      if (direction === "survey") {
        await checkSurveyLayout();
        assert.equal(await el("#tree code, #tree svg").count(), 0);
        assert.equal(await el("#tree button > span:first-child").count(), 30);
        assert.equal(await el("header #surveyNavigation").count(), 0);
        const sidebar = await el("#sidebar").boundingBox();
        assert.equal((await el(navigation).boundingBox()).x, sidebar.x + sidebar.width);
        await el("#search").fill("B01");
        assert.equal(await el("#tree button").count(), 0);
        await el("#search").fill("");
        await click("#surveyBrand");
        assert.ok(await el("#sidebar").isVisible());
        await click(navigation);
        assert.ok(await el("#sidebar").isHidden());
        assert.equal((await el(navigation).boundingBox()).x, initialBox.x);
        await click(navigation);
        assert.ok(await el("#sidebar").isVisible());
        for (const author of ["You", "Lorekeeper"]) {
          const papers = await el(`.message[data-author="${author}"]`).evaluateAll(sheets => sheets.map(sheet => {
            const paper = getComputedStyle(sheet, "::before");
            const style = getComputedStyle(sheet);
            return {
              image: paper.borderImageSource, repeat: paper.borderImageRepeat,
              tilt: style.transform, paperTilt: paper.transform, height: sheet.offsetHeight,
              top: parseFloat(style.paddingTop), side: parseFloat(style.paddingLeft)
            };
          }));
          assert.ok(new Set(papers.map(sheet => sheet.tilt)).size > 1);
          for (const sheet of papers) {
            assert.match(sheet.image, /slip\.webp/);
            assert.match(sheet.repeat, /repeat$/);
            assert.notEqual(sheet.tilt, "none");
            assert.equal(sheet.paperTilt, "none");
            assert.ok(sheet.height >= 100 && sheet.top >= 20 && sheet.side >= 24);
          }
        }
        assert.match(await el("#send").evaluate(n => getComputedStyle(n, "::after").backgroundImage), /survey-seal\.webp/);
        await checkSurveyReply();
        await key("Alt+m");
        assert.ok(await el("#surveyChart").isVisible());
        await checkLandmarks();
        await checkWalker();
        await checkRoundTrip("#surveyTrail");
        const messageCount = await el(".message").count();
        await click("#previewWalk");
        await checkResponseWalk("#walkPreview");
        await checkResponseStop();
        assert.equal(await el(".message").count(), messageCount);
        assert.equal(await el("#previewWalk").getAttribute("aria-pressed"), "true");
        await checkSurveyReply();
        await el("#messages .survey-response").waitFor();
        assert.ok(await el("#walkPreview").isHidden());
        await page.evaluate(() => { document.documentElement.style.zoom = "150%"; });
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        await checkRoundTrip("#surveyTrail");
        await checkResponseWalk("#messages .survey-response");
        await page.evaluate(() => { document.documentElement.style.zoom = ""; });
        await el("#messages .survey-response").waitFor({ state: "detached" });
        assert.match(await text("#messages .message:last-child p"), /next reading of the Annals/);
        assert.ok(await el("#reply:focus").count());
        await el("#walkPreview .survey-response").waitFor();
        await click("#previewWalk");
        assert.equal(await el(".survey-response").count(), 0);
        await key("Alt+m");
        assert.ok(await el("#previewWalk").isHidden());
        assert.ok(await el("#surveyChart").isHidden());
        const firstTilt = () => el(".message").first().evaluate(n => getComputedStyle(n).transform);
        const beforeSend = await firstTilt();
        await el("#reply").fill("What happens if the novice turns back?\n".repeat(80));
        await click("#send");
        await page.waitForFunction(() => {
          const pane = document.querySelector("#messages");
          return pane.scrollWidth === pane.clientWidth;
        });
        assert.equal(await firstTilt(), beforeSend);
        await click("#reset");
        await click("#restart");
      }
      await checkPreview();
      await checkRecordMarkdown();
      await checkStart();
      await recover();
      if (direction !== "folio") {
        await click("#fold");
        assert.ok(await el("#note").isHidden());
        await key("Enter");
        assert.ok(await el("#passage:focus-visible").count());
      }
      await click("#accept");
      assert.ok((await riteText()).includes(proposal));
      assert.match(await text("#outcome"), /Accepted/);
      assert.equal(await text("#records .dirty"), "Unsaved");
      assert.ok(await el(field).evaluate(n => n === document.activeElement));
      await key("Alt+m");
      assert.ok(await el(field).evaluate(n => n === document.activeElement));
      await key("Alt+m");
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
      assert.equal(await el("#records [aria-pressed=true] .dirty").count(), 0);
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
      await click("#minimal");
      assert.equal((await el("main").boundingBox()).width, width);
      assert.ok(await el("#reply:focus").count());
      await key("Alt+m");
      assert.equal((await el("main").boundingBox()).width, initialBox.width);
      const handle = await el("#split").boundingBox();
      const gripX = handle.x + handle.width * .5;
      const gripY = handle.y + handle.height * (direction === "register" ? .37 : .5);
      await page.mouse.move(gripX, gripY);
      await page.mouse.down();
      await page.mouse.move(gripX - 55, gripY);
      await page.mouse.up();
      assert.ok((await el("#split").boundingBox()).x < handle.x - 40);
      await key("Control+b");
      assert.ok(await el("#sidebar").isHidden());
      await key("Control+b");
      assert.ok(await el("#sidebar").isVisible());
      await page.setViewportSize({width: 970, height: 730});
      await el("#sidebar").waitFor({state:"hidden"});
      assert.equal((await el("main").boundingBox()).x, 0);
      await click(navigation);
      await el("#sidebar").waitFor({state:"visible"});
      await key("Alt+r");
      await el("#sidebar").waitFor({state:"hidden"});
      await key("Alt+m");
      assert.equal(await el("#minimal").getAttribute("aria-pressed"), "true");
      await page.setViewportSize({width, height});
      await el("#sidebar").waitFor({state:"visible"});
      assert.equal((await el("main").boundingBox()).width, width);
      await key("Alt+m");
      assert.ok(await el("#reply").evaluate(n => n === document.activeElement && n.matches(":focus-visible")));
      assert.equal(await el("#reply").inputValue(), draft);
      const offset = await el(heading).evaluate(n =>
        n.getBoundingClientRect().top - n.closest("article").getBoundingClientRect().top);
      assert.ok(Math.abs(offset) < 6, "Trial moved to " + offset);
      if (direction === "folio") {
        // The wax extends past the Send label. Its center must send the letter.
        const send = await el("#send").boundingBox();
        await page.mouse.click(send.x + send.width + 30, send.y + send.height / 2);
      } else if (direction === "survey") {
        const send = await el("#send").boundingBox();
        await page.mouse.click(send.x + send.width - send.height / 2, send.y + send.height / 2);
      } else await key("Control+Enter");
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
      await tabTo("#options");
      await key("Enter");
      await tabTo("#still");
      await key("Space");
      await key("Escape");
      assert.ok(await el("body.still:not(.minimal)").count());
      assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
      await key("Alt+m");
      assert.ok(await el("body.still.minimal").count());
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
      await shot("minimal");
      assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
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
      if (direction === "survey") {
        assert.ok(await el("#surveyChart").isVisible());
        assert.equal(await el(".survey-response").count(), 0);
        assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
      }

      // Older entries stay reachable after enough new conversations.
      for (let i = 0; i < 5; i++) await click("#Agents [data-new=Lorekeeper]");
      assert.equal(await el(".agent:first-child [data-chat]").count(), 10);
      await click("[data-page=Lorekeeper]");
      assert.equal(await el(".agent:first-child [data-chat]").count(), 3);
      await click("[data-page=Lorekeeper]");
      await click("[data-expand=Lorekeeper]");
      assert.equal(await el(".agent:first-child [data-chat]").count(), 5);
      await click("#reset");
      await click("#restart");
      await recover();
      await click("#reject");
      assert.ok((await riteText()).includes(original));
      assert.match(await text("#outcome"), /Rejected/);
      await page.evaluate(() => document.documentElement.style.fontSize = "125%");
      await click("#passage");
      await key("Alt+r");
      await page.keyboard.type(draft);
      for (const other of directions) {
        await el("#direction").selectOption(other);
        assert.equal(await el("#reply").inputValue(), draft);
        assert.match(await text("#outcome"), /Rejected/);
        assert.match(await current(), /The ruins of Oakhaven/);
        assert.ok(await el("#document").evaluate(n => n.clientWidth > 0 && n.scrollWidth === n.clientWidth));
      }
      assert.deepEqual(errors, []);
      console.log(direction + " " + width + " × " + height + " passed");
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
