import React, { useState } from "react";
import {
  ArrowUpRight,
  MailOpen,
  Download,
  Heart,
  Check,
  RefreshCw,
  Ticket,
  MessagesSquare,
  Sparkles,
} from "lucide-react";
import { phrases } from "./moments.js";
import { wrap } from "./keepsakes.jsx";

const chapters = [
  [
    "meanings",
    "What I really mean",
    MessagesSquare,
    "Read between the lines of three everyday Telugu texts.",
    "/twilight.webp",
  ],
  [
    "postcard",
    "A postcard from someday",
    MailOpen,
    "Turn over a postcard from a day you haven’t lived yet.",
    "/rain-story1.webp",
  ],
  [
    "dates",
    "A little more time",
    Ticket,
    "Pick a date for two, even if you’re miles apart.",
    "/monsoon.webp",
  ],
];

export function Sampler() {
  return (
    <section id="inside">
      <div className="label">INSIDE THE DEMO</div>
      <h2>
        Little ways to say <em>I love you</em>
      </h2>
      <div className="samples">
        {chapters.map(([key, title, Icon, description, image]) => (
          <a key={key} href={"#demo/" + key}>
            <img loading="lazy" src={image} alt="" />
            <Icon />
            <h3>{title}</h3>
            <span>{description}</span>
            <strong>
              Try this chapter <ArrowUpRight />
            </strong>
          </a>
        ))}
      </div>
    </section>
  );
}

export function MomentEditor({ values, change, omitted, toggle }) {
  return (
    <div className="momentEditor">
      <h3>Personal touches</h3>
      <p>
        Already written for you. Open a chapter to edit its words or switch it
        off.
      </p>
      {chapters.map(([key, name, Icon], i) => {
        if (values[key] === undefined) return null;
        const active = !omitted.includes(key);
        const fields = Array.isArray(values[key]) ? values[key] : [values[key]];
        return (
          <div className="momentLine" key={key}>
            <button
              role="switch"
              aria-checked={active}
              aria-label={"Include " + name}
              onClick={() => toggle(key)}
            >
              <span />
            </button>
            <details>
              <summary>
                <Icon />
                {name}
              </summary>
              {fields.map((text, j) => (
                <label key={j}>
                  {i === 0
                    ? phrases[j].join(" · ")
                    : i === 1
                      ? "Your note from the future"
                      : "Date idea " + (j + 1)}
                  <textarea
                    rows={i === 1 ? 5 : 3}
                    maxLength={i === 1 ? 400 : 200}
                    value={text}
                    onChange={(e) => change(key, j, e.target.value)}
                  />
                </label>
              ))}
              {i === 2 && (
                <p>They can pick one and send it with their reply.</p>
              )}
              {active && !fields.some((text) => text.trim()) && (
                <p>This chapter will be skipped while it’s empty.</p>
              )}
              {!active && <p>This chapter is off. Switch it on to share it.</p>}
            </details>
          </div>
        );
      })}
    </div>
  );
}

export function Meanings({ s }) {
  const [picked, pick] = useState(null);
  return (
    <div className="heartWords">
      <p>Tap a text to see what I leave unsaid.</p>
      <div className="texts">
        {phrases.map(
          ([te, en], i) =>
            s.meanings[i]?.trim() && (
              <button
                key={te}
                onClick={() => pick(i)}
                aria-pressed={picked === i}
              >
                <span lang="te-Latn">{te}</span>
                <span>{en}</span>
              </button>
            ),
        )}
      </div>
      <div className="unsaid" aria-live="polite">
        {picked === null ? (
          <span className="waiting">
            <Heart fill="currentColor" /> {s.from} left something here for you
          </span>
        ) : (
          <blockquote key={picked}>
            <span>{s.to},</span> {s.meanings[picked]}
          </blockquote>
        )}
      </div>
    </div>
  );
}

async function saveCard(s, src) {
  const img = new Image();
  img.src = src;
  await Promise.all([
    img.decode(),
    document.fonts.load("italic 52px 'Playfair Display Variable'"),
    document.fonts.load("700 64px Caveat"),
  ]);
  const c = document.createElement("canvas");
  c.width = 1200;
  const ctx = c.getContext("2d");
  const font = "italic 46px 'Playfair Display Variable', Georgia, serif";
  ctx.font = font;
  const lines = wrap(ctx, s.postcard.trim().replace(/\s+/g, " "), 1000);
  c.height = 1240 + lines.length * 70;
  ctx.fillStyle = "#fff6e5";
  ctx.fillRect(0, 0, 1200, c.height);
  ctx.strokeStyle = "#c18f62";
  ctx.lineWidth = 2;
  ctx.strokeRect(25, 25, 1150, c.height - 50);
  const scale = Math.max(1080 / img.width, 700 / img.height);
  const w = 1080 / scale,
    h = 700 / scale;
  ctx.drawImage(
    img,
    (img.width - w) * 0.75,
    (img.height - h) * 0.48,
    w,
    h,
    60,
    60,
    1080,
    700,
  );
  ctx.fillStyle = "#a34740";
  ctx.textAlign = "center";
  ctx.font = "600 26px 'DM Sans Variable', sans-serif";
  ctx.fillText("♥    P O S T M A R K E D    ·    S O M E D A Y    ♥", 600, 845);
  ctx.textAlign = "left";
  ctx.fillStyle = "#4d2832";
  ctx.font = "700 64px Caveat, cursive";
  ctx.fillText("Dear " + s.to + ",", 100, 964, 990);
  ctx.font = font;
  lines.forEach((line, i) => ctx.fillText(line, 100, 1055 + i * 70, 1000));
  ctx.font = "700 64px Caveat, cursive";
  ctx.textAlign = "right";
  ctx.fillStyle = "#a34740";
  ctx.fillText("— " + s.from, 1090, c.height - 105, 980);
  const link = document.createElement("a");
  link.href = c.toDataURL();
  link.download = "Someday.png";
  link.click();
}

export function Someday({ s, art }) {
  const [back, flip] = useState(false),
    [status, say] = useState("");
  async function save() {
    say("Saving…");
    try {
      await saveCard(s, art);
      say("");
    } catch {
      say("Couldn’t save the postcard. Please try again.");
    }
  }
  return (
    <div className="someday">
      <button
        className="turnCard"
        aria-label={back ? "See the picture" : "Turn the postcard over"}
        aria-describedby="postcardText"
        onClick={() => flip(!back)}
      >
        {back ? (
          <span
            id="postcardText"
            key="back"
            className="reverse"
            aria-live="polite"
          >
            <span className="postmark">
              SOMEDAY <Heart fill="currentColor" />
            </span>
            <strong>Dear {s.to},</strong>
            <span>{s.postcard}</span>
            <strong>— {s.from}</strong>
          </span>
        ) : (
          <span id="postcardText" key="front" className="picture">
            <img src={art} alt="" />
            <span className="postmark">
              SOMEDAY <Heart fill="currentColor" />
            </span>
            <strong>For {s.to}, with love</strong>
          </span>
        )}
      </button>
      <div className="postalActions">
        <button className="glassBtn" onClick={() => flip(!back)}>
          <RefreshCw />
          {back ? "See picture" : "Turn it over"}
        </button>
        {back && (
          <button
            className="glassBtn"
            disabled={status === "Saving…"}
            onClick={save}
          >
            <Download />
            Save postcard
          </button>
        )}
      </div>
      {status && <p role="status">{status}</p>}
    </div>
  );
}

export function Dates({ s, art, choice, choose, preview, sent }) {
  return (
    <div className="ticketBox">
      <p>Which one sounds like us, {s.to}?</p>
      {s.dates.map(
        (text, i) =>
          text.trim() && (
            <button
              className="dateStub"
              aria-pressed={choice === i}
              key={i}
              onClick={() => choose(choice === i ? null : i)}
            >
              <img
                src={
                  [
                    art,
                    s.theme === 3 ? "/rain-story1.webp" : "/terrace.webp",
                    s.theme === 2 ? "/rain.webp" : "/letter.webp",
                  ][i]
                }
                alt=""
              />
              <span>
                <b>ADMIT TWO　/　0{i + 1}</b>
                {text}
              </span>
              <span className="stubEdge">
                {choice === i ? <Check /> : <Heart />}
              </span>
            </button>
          ),
      )}
      <p className="ticketHint" role="status">
        <Sparkles />
        {preview
          ? "Preview only. Your pick stays here."
          : sent
            ? "Your reply is already in. This pick stays here."
            : choice === null
              ? "Pick one to add it to your reply at the end."
              : "Added to your draft. Only you can send it."}
      </p>
    </div>
  );
}
