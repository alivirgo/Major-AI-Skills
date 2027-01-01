const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("../../examples/spotlight/node_modules/playwright");
const root = path.resolve(__dirname, "../..");
(async () => {
  const browser = await chromium.launch();
  try {
    // Both published READMEs embed this file as an image. Malformed XML breaks the whole terminal.
    const snake = await browser.newPage({ reducedMotion: "no-preference" });
    const svg = fs.readFileSync(path.join(root, "assets/snake-text.svg"));
    await snake.setContent(`<img src="data:image/svg+xml;base64,${svg.toString("base64")}">`);
    await snake.locator("img").evaluate(image => image.decode());
    await snake.goto(pathToFileURL(path.join(root, "assets/snake-text.svg")).href);
    const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
    const titles = await snake.locator(".line").allTextContents();
    assert.equal(titles.length, 6);
    for (const title of titles) assert(readme.includes(title), title);
    for (const [time, expected] of [[0, 0], [2500, 1], [7200, 2], [9000, 3], [15500, 4], [17000, 5], [23500, 6], [24000, 0]]) {
      const { score, visible, rows } = await snake.evaluate(ms => {
        for (const animation of document.getAnimations()) {
          animation.pause();
          animation.currentTime = ms;
        }
        const digits = document.querySelector(".digits");
        const score = Math.abs(new DOMMatrix(getComputedStyle(digits).transform).f) / 32;
        const rows = [...document.querySelectorAll(".line")].map(line => line.getCTM().f);
        // Hit testing respects the animated clip. Sample the first and last letters of each title.
        const visible = [...document.querySelectorAll(".line")].map(line => {
          const rect = line.getBoundingClientRect();
          return [rect.left + 5, rect.right - 5].map(x =>
            document.elementsFromPoint(x, rect.top + rect.height / 2).includes(line));
        });
        return { score, visible, rows };
      }, time);
      assert.equal(score, expected, `Score at ${time} ms`);
      assert.equal(new Set(rows).size, 6);
      if (time === 0 || time === 24000) assert(visible.flat().every(Boolean));
      if (time === 2500) assert.deepEqual(visible[0], [false, true]);
      if (time === 23500) assert(!visible.flat().some(Boolean));
    }
    await snake.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await snake.evaluate(() => document.getAnimations().length), 0);
    await snake.close();
    for (const width of [390, 1280]) {
      const page = await browser.newPage({ viewport: { width, height: 800 }, reducedMotion: "reduce" });
      await page.route("https://snake.test/**", route => {
        const file = new URL(route.request().url()).pathname.slice(1);
        if (!["snake.html", "assets/readme-snake.js", "README.md"].includes(file)) return route.abort();
        return route.fulfill({ path: path.join(root, file) });
      });
      await page.goto("https://snake.test/snake.html");
      await page.locator("footer").waitFor({ timeout: 5000 });
      assert.equal(await page.locator("#toggle").textContent(), "Play");
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      const first = await page.locator("#page").textContent();
      await page.locator("#next").click();
      assert.notEqual(await page.locator("#page").textContent(), first);
      await page.locator("#prev").click();
      await page.keyboard.press("ArrowUp");
      await page.waitForFunction(() => Number(document.querySelector("#count").textContent) > 0, null, { timeout: 8000 });
      await page.locator("#toggle").click();
      await page.locator("#restore").click();
      assert.equal(await page.locator("#count").textContent(), "0000");
      await page.close();
    }
    console.log("PASS README snake");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
