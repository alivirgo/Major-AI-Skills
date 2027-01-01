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
    for (const [time, remaining] of [[0, 3], [720, 2], [2920, 1], [5520, 0], [8000, 3]]) {
      const { apples, score, distance } = await snake.evaluate(ms => {
        for (const animation of document.getAnimations()) {
          animation.pause();
          animation.currentTime = ms;
        }
        const food = [...document.querySelectorAll(".label")].map(label => label.parentNode);
        const apples = food.filter(group => getComputedStyle(group).opacity === "1").length;
        const digits = document.querySelector(".digits");
        const score = Math.abs(new DOMMatrix(getComputedStyle(digits).transform).f) / 32;
        const head = document.querySelector(".face").getCTM();
        const target = food[2 - apples]?.getCTM();
        const distance = target ? Math.hypot(head.e - target.e, head.f - target.f) : 0;
        return { apples, score, distance };
      }, time);
      assert.equal(apples, remaining, `Apple count at ${time} ms`);
      assert.equal(score, 3 - remaining, `Score at ${time} ms`);
      assert(distance < 17, `Missed apple at ${time} ms`);
    }
    await snake.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await snake.evaluate(() => document.getAnimations().length), 0);
    await snake.close();
    console.log("PASS README snake");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
