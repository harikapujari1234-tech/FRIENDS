import { moments } from "./moments.js";
import { message } from "./messages.js";
const versions = new Set();
for (let t = 0; t < 10; t++)
  for (let o = 0; o < 6; o++)
    for (let v = 0; v < 5; v++) {
      const m = message(t, o, v);
      const pieces = moments(t, o, v);
      assert(pieces.postcard.length > 0 && pieces.postcard.length <= 400);
      assert(
        pieces.meanings.length === 3 &&
          pieces.meanings.every((x) => x.length > 0 && x.length <= 200),
      );
      if (o === 5) assert.equal(pieces.dates, undefined);
      else
        assert(
          pieces.dates.length === 3 &&
            pieces.dates.every((x) => x.length > 0 && x.length <= 200),
        );
      assert(
        m.notes.length === 6 && m.notes.every(Boolean) && m.end.length <= 100,
      );
      assert(
        m.captions.length === 12 &&
          m.captions.every((c) => c.length > 0 && c.length <= 100),
      );
      assert(m.letter.length <= 3000 && m.letter.split("\n\n").length === 3);
      versions.add(m.letter);
    }
assert.equal(versions.size, 300);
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
  await p.getByLabel("Next scene").click();
  assert.match(await p.locator(".scenes").innerText(), /Moonlight/);
  await p.getByLabel("Previous scene").click();
  assert.match(await p.locator(".scenes").innerText(), /Telugu Prema/);
  await click("View all 10 themes");
  const art = await p.locator("#themes img").evaluateAll(async (imgs) =>
    Promise.all(
      imgs.map(async (img) => {
        await img.decode();
        return img.src;
      }),
    ),
  );
  assert.equal(new Set(art).size, 10);
  await click("Sound off");
  await click("Sound on");
  await click("View demo");
  await p.getByLabel("Unseal letter").click();
  await p.getByText("Hold my heart", { exact: true }).first().waitFor();
  await p.waitForFunction(
    () => document.querySelector(".experience audio").currentTime > 0,
  );
  await p.getByLabel("Hold my heart").press("Enter");
  await p.locator(".heartReveal").waitFor();
  await p.getByLabel("Browse chapters").click();
  await p
    .locator("dialog")
    .getByText(/Flowers for you/)
    .click();
  for (let i = 0; i < 5; i++) await p.getByText(/Grow a flower/).click();
  const verifyDownload = async (label, name) => {
    const [d] = await Promise.all([p.waitForEvent("download"), click(label)]);
    assert.equal(d.suggestedFilename(), name);
    assert.equal(await d.failure(), null);
  };
  await verifyDownload("Save bouquet", "Flowers.png");
  async function chapter(title) {
    await p.getByLabel("Browse chapters").click();
    await p.locator(".chapterList").getByText(title).click();
  }
  await chapter("What I really mean");
  for (const label of ["Thinnava?", "Intiki cheraka cheppu", "Inka cheppu…"]) {
    await click(label);
    await p.locator(".unsaid blockquote").waitFor();
  }
  await chapter("A postcard from someday");
  await click("Turn it over");
  await p
    .getByText(/whole Sunday/)
    .first()
    .waitFor();
  await verifyDownload("Save postcard", "Someday.png");
  await p.getByLabel("Browse chapters").click();
  await p
    .locator("dialog")
    .getByText(/Dear Siri/)
    .click();
  await verifyDownload("Save my letter", "NeeKosam-letter.png");
  await p.getByLabel("Browse chapters").click();
  await p
    .locator("dialog")
    .getByText(/One last thing/)
    .click();
  await click("Our little film");
  await p.getByLabel("Include NeeKosam piano music").uncheck();
  await click("Create film");
  await p.locator(".maker canvas").waitFor();
  await p.getByLabel("Close film").click();
  await click("Exit preview");
  await click("Create a surprise");
  await fill("Your name", "Arjun");
  await fill("Their name", "Siri");
  await p.getByLabel("Occasion").selectOption({ label: "Birthday" });
  await p.getByLabel(/Something only you two know/).fill("Our last bus");
  await click("Telugu touch");
  await click("Moonlight");
  assert.match(await p.locator(".sample").innerText(), /Puttina roju/);
  assert.match(await p.locator(".sample").innerText(), /vennela/);
  await click("Review & share");
  await p.getByRole("switch", { name: "Include A little more time" }).click();
  await p.locator(".momentLine summary").nth(1).click();
  await p.getByLabel("Your note from the future").fill("");
  await p
    .getByLabel("Your note from the future")
    .fill("I saved the last mango for you.");
  await click("Preview surprise");
  await click("Exit preview");
  await click("Create link & QR");
  const quickLink = await p.getByLabel("Gift link").inputValue();
  const data = await p.request.post(
    quickLink.split("#")[0] + "api/" + quickLink.split("/").pop() + "/open",
    { data: {} },
  );
  const { story } = await data.json();
  assert.match(story.letter, /Puttina roju/);
  assert(story.letter.endsWith("P.S. Our last bus"));
  assert.equal(story.notes.length, 6);
  assert.equal(story.dates, undefined);
  assert.equal(story.postcard, "I saved the last mango for you.");
  assert.deepEqual(story.meanings, moments(1, 2, 2).meanings);
  await click("Manage surprise");
  await click("Delete");
  await click("Create your first surprise");
  await fill("Your name", "Arjun");
  await fill("Their name", "Siri");
  await click("Customize");
  await fill("A moment you remember", "Our own memory");
  await click("Back");
  await click("Quiet promise");
  await p.getByLabel("Occasion").selectOption({ label: "Anniversary" });
  await click("Customize");
  assert.equal(
    await p.getByLabel("A moment you remember").inputValue(),
    "Our own memory",
  );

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
  await p.locator(".momentLine summary").nth(2).click();
  await fill("Date idea 1", "Tea with you at 5");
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
  await p.getByLabel("Include names").uncheck();
  await verifyDownload("Save QR", "NeeKosam.png");
  await p.goto(link);
  await fill("Secret answer", "Wrong");
  await click("Unlock");
  await p.getByText("Try another answer.").waitFor();
  await fill("Secret answer", "hyd");
  await click("Unlock");
  await click("Open my surprise");
  await chapter("A little more time");
  await p.locator(".dateStub").first().click();
  await click("Next");
  assert.match(await p.locator(".pickedDate").innerText(), /Tea with you at 5/);
  const checkReply = () =>
    p.request
      .post(link.split("#")[0] + "api/" + link.split("/").pop() + "/inbox", {
        data: { owner: management.split("/").pop() },
      })
      .then((r) => r.json());
  assert.deepEqual(await checkReply(), {});
  await click("Remove pick");
  await click("Read again");
  await p.locator(".scene-letter").waitFor();
  await click("Next");
  await p.locator(".dateStub").first().click();
  await click("Next");
  await click("Add a hug");
  await click("Send one reply");
  await click("Sent with love ♥");
  assert.match(
    (await checkReply()).note,
    /Tea with you at 5[\s\S]+biggest hug/,
  );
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
