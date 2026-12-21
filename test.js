import { chromium } from "playwright-core";
import { PNG } from "pngjs";
import decode from "jsqr";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const p = await b.newPage(),
    errors = [];
  p.on("pageerror", (e) => {
    console.error(e);
    errors.push(e);
  });
  p.setDefaultTimeout(3500);
  const click = (name) => p.getByText(name, { exact: true }).first().click(),
    fill = (title, v) => p.getByLabel(title).first().fill(v);
  p.on("dialog", (d) => {
    console.log(d.message());
    d.accept();
  });
  p.on("response", (r) => {
    if (r.status() >= 400) console.log(r.status(), r.url());
  });
  await p.goto(process.env.BASE || "http://localhost:3000");
  for (let width of [1440, 390]) {
    await p.setViewportSize({ width, height: 900 });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: "/tmp/" + width + ".png" });
    assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
  }
  await click("Create a surprise");
  await fill("Your name", "Arjun");
  await fill("Their name", "Siri");
  await click("Continue");
  await p.locator("input[type=file]").first().setInputFiles("public/love.webp");
  await click("Continue");
  await fill("Your love letter", "ప్రేమతో");
  await click("Continue");
  for (const g of [
    "Photo puzzle",
    "Butterflies",
    "Piano",
    "Star wishes",
    "Magic mirror",
    "Candles",
    "Wipe the mist",
    "Little movie",
  ])
    await click(g);
  await fill("A question", "Where?");
  await fill("Answer ·", "Hyd");
  await click("Continue");
  await click("Create link & QR");
  const link = await p.getByLabel("Gift link").inputValue();
  const management = p.url();
  for (const label of [
    "Rose Heart",
    "Moonlight",
    "Golden Luxury",
    "Minimal Heart",
    "Polaroid",
    "Telugu Prema",
    "Love Letter",
  ]) {
    await p.getByRole("button", { name: label, exact: true }).click();
    await p.waitForTimeout(300);
    let png = PNG.sync.read(
      Buffer.from(
        await p.locator("canvas").evaluate((c) => c.toDataURL().split(",")[1]),
        "base64",
      ),
    );
    assert.equal(decode(png.data, png.width, png.height)?.data, link);
  }
  await p.goto(link);
  await fill("Secret answer", "Wrong");
  await click("Unlock");
  await p.getByText("Try another answer.").waitFor();
  await fill("Secret answer", "hyd");
  await click("Unlock");
  await click("Open my surprise");
  for (let i = 0; i < 12; i++) await click("Next");
  await click("Send something back");
  await click("Add a hug");
  await click("Send one reply");
  await click("Sent with love ♥");
  await p.goto(management);
  await p
    .getByText(/biggest hug/)
    .first()
    .waitFor();
  await click("Manage surprise");
  await click("Delete");
  await click("Create your first surprise");
  assert.equal(errors.length, 0);
  console.log("Passed");
} finally {
  await b.close();
}
