import { join } from "node:path";
import express from "express";
import { rateLimit } from "express-rate-limit";
import { DatabaseSync } from "node:sqlite";
import { randomUUID, scryptSync } from "node:crypto";
import { z } from "zod";
const short = z.string().max(100),
  name = short.trim().min(1),
  long = z.string().max(3000);
const audio = z
  .string()
  .regex(/^(data:audio\/|$)/)
  .optional();
const gift = z.object({
  to: name,
  from: name,
  theme: z.number().int().min(0).max(9),
  occasion: short,
  sound: short,
  letter: long.trim().min(1),
  first: long.optional(),
  why: long.optional(),
  future: long.optional(),
  meanings: z.array(z.string().max(200)).length(3).optional(),
  postcard: z.string().max(400).optional(),
  dates: z.array(z.string().max(200)).length(3).optional(),
  date: short.optional(),
  end: short.optional(),
  games: z.array(short).max(10),
  notes: z.array(long.nullable()).max(6),
  photos: z
    .array(
      z.object({
        url: z.string().startsWith("data:image/jpeg;base64,"),
        text: short,
      }),
    )
    .max(12),
  voice: audio,
  song: audio,
  video: z
    .string()
    .regex(/^(data:video\/|$)/)
    .optional(),
});
const app = express(),
  db = new DatabaseSync(
    process.env.DB_PATH || join(import.meta.dirname, "stories.db"),
  );
db.exec(
  "CREATE TABLE IF NOT EXISTS gifts(id TEXT PRIMARY KEY, owner TEXT, question TEXT, answer TEXT, story TEXT, reply TEXT)",
);
const one = (id, cols = "*") =>
  db.prepare("SELECT " + cols + " FROM gifts WHERE id=?").get(id);
const digest = (s, id) =>
  s ? scryptSync(String(s).trim().toLowerCase(), id, 32).toString("hex") : "";
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.set({
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
  });
  next();
});
app.use(
  "/api",
  rateLimit({ windowMs: 60000, limit: 80 }),
  (req, res, next) => {
    res.set("Cache-Control", "no-store");
    if (req.method === "POST" && !req.is("application/json"))
      return res.sendStatus(415);
    next();
  },
  express.json({ limit: "25mb" }),
);
app.post(
  "/api/create",
  rateLimit({ windowMs: 3600000, limit: 30 }),
  (req, res) => {
    const { question = "", answer = "" } = req.body;
    const result = gift.safeParse(req.body.story);
    if (!result.success || !short.safeParse(answer).success)
      return res.sendStatus(400);
    const story = result.data;
    if (
      !story?.to ||
      !story.from ||
      typeof question !== "string" ||
      question.length > 200 ||
      !!question !== !!answer
    )
      return res.sendStatus(400);
    const id = randomUUID(),
      owner = randomUUID();
    db.prepare("INSERT INTO gifts VALUES(?,?,?,?,?,NULL)").run(
      id,
      owner,
      question,
      digest(answer, id),
      JSON.stringify(story),
    );
    res.json({ id, owner });
  },
);
app.post("/api/:id/:op", (req, res) => {
  const { id, op } = req.params,
    { owner, answer, reply } = req.body;
  if (answer !== undefined && !short.safeParse(answer).success)
    return res.sendStatus(400);
  const row = one(id, "owner,question,answer");
  if (!row) return res.sendStatus(404);
  if (owner === row.owner) {
    if (op === "delete") {
      db.prepare("DELETE FROM gifts WHERE id=?").run(id);
      return res.json({});
    }
    if (op === "inbox")
      return res.json(JSON.parse(one(id, "reply").reply) || {});
  } else if (row.answer && digest(answer, id) !== row.answer)
    return res.json({ question: row.question });
  if (op === "open")
    return res.json({ story: JSON.parse(one(id, "story").story) });
  if (op === "reply") {
    if (
      !z.object({ note: long, voice: audio }).strict().safeParse(reply)
        .success ||
      JSON.stringify(reply).length > 6000000
    )
      return res.sendStatus(400);
    const result = db
      .prepare("UPDATE gifts SET reply=? WHERE id=? AND reply IS NULL")
      .run(JSON.stringify(reply), id);
    return res.json({ saved: !!result.changes });
  }
  res.sendStatus(403);
});
// Managed Node loaders may require this entry point synchronously.
async function start() {
  if (process.argv.includes("--dev")) {
    const { createServer } = await import("vite");
    const vite = await createServer({
      server: {
        middlewareMode: true,
        fs: {
          deny: ["**/*.db*", "**/.env*", "**/*.{crt,pem}", "**/.git/**"],
        },
      },
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(join(import.meta.dirname, "dist")));
  }
  app.listen(process.env.PORT || 3000, () =>
    console.log("NeeKosam server listening"),
  );
}

start().catch((error) => {
  console.error("NeeKosam startup failed", error);
  process.exitCode = 1;
});
