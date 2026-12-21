import React, { useState, useRef, useEffect } from "react";
import { Heart, Download, Flower2, RotateCcw } from "lucide-react";

export function Seal({ open, started }) {
  return (
    <button
      className={"fold" + (started ? " unfolding" : "")}
      aria-label="Unseal letter"
      onClick={open}
    >
      <span className="slip">
        <Heart fill="currentColor" />
      </span>
      <span className="pocket" />
      <span className="flap" />
      <span className="wax">
        <Heart />
      </span>
    </button>
  );
}

export function Pulse({ photo }) {
  const [mode, set] = useState("rest");
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  function begin() {
    if (mode !== "rest") return;
    set("holding");
    timer.current = setTimeout(() => set("open"), 3000);
  }
  function stop() {
    clearTimeout(timer.current);
    set((was) => (was === "open" ? was : "rest"));
  }
  if (mode === "open")
    return (
      <div className="heartReveal">
        <img src={photo} alt="A memory for you" />
        <p>Inni maatalu raasinaa, nuvvu edurugaa unte navvesthaanemo.</p>
      </div>
    );
  return (
    <div className="pulseWrap">
      <button
        className={"pulseButton " + mode}
        aria-label="Hold my heart"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          begin();
        }}
        onLostPointerCapture={stop}
        onContextMenu={(e) => e.preventDefault()}
        onClick={(e) => {
          if (!e.detail) set("open");
        }}
      >
        <svg className="circle" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="47" pathLength="1" />
        </svg>
        <Heart fill="currentColor" />
      </button>
      <p aria-live="polite">
        {mode === "rest" ? "Hold for three seconds" : "Stay here with me…"}
      </p>
    </div>
  );
}
function download(c, title) {
  const a = document.createElement("a");
  a.href = c.toDataURL();
  a.download = title + ".png";
  a.click();
}
const stems = [
  [0, -0.06, 366],
  [1, -0.67, 323],
  [2, 0.57, 350],
  [4, 0.94, 245],
  [5, -1.04, 240],
  [3, 0.2, 238],
];
const flowerWords = [
  "For the way you make me feel seen.",
  "For the light you bring into ordinary days.",
  "For every time you’ve made me laugh.",
  "For the dreams you’re still growing into.",
  "For the quiet moments we share.",
  "And this one is simply because it’s you.",
];
export function Bouquet({ to, from }) {
  const canvas = useRef();
  const [count, set] = useState(1);
  const [image, load] = useState();
  useEffect(() => {
    const img = new Image();
    img.onload = () => load(img);
    img.src = "/botanical.webp";
    return () => {
      img.onload = null;
    };
  }, []);
  useEffect(() => {
    if (!image) return;
    const ctx = canvas.current.getContext("2d");
    ctx.save();
    ctx.scale(2, 2);
    ctx.fillStyle = "#fff8ec";
    ctx.fillRect(0, 0, 700, 642);
    ctx.strokeStyle = "#dbb68d";
    ctx.strokeRect(12, 12, 676, 618);
    ctx.textAlign = "center";
    ctx.fillStyle = "#812d49";
    ctx.font = "italic 43px Georgia,serif";
    ctx.fillText("For " + to, 350, 84, 585);
    for (let [index, angle, length] of stems.slice(0, count)) {
      ctx.save();
      ctx.translate(350, 480);
      ctx.rotate(angle);
      ctx.drawImage(
        image,
        (index % 3) * 512,
        Math.floor(index / 3) * 512,
        512,
        512,
        -length / 2,
        -length,
        length,
        length,
      );
      ctx.restore();
    }
    ctx.fillStyle = "#a33853";
    ctx.fill(
      new Path2D(
        "M350 475 Q260 410 288 472 Q298 500 350 475 Q438 412 413 470 Q400 495 350 475 M342 472 L309 539 L330 528 L335 544 L353 475 L380 531 L386 515 L403 520 L353 471Z",
      ),
    );
    ctx.fillStyle = "#dc7382";
    ctx.beginPath();
    ctx.arc(350, 475, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#812d49";
    ctx.font = "italic 26px Georgia,serif";
    ctx.fillText("With love, " + from, 350, 594, 570);
    ctx.restore();
  }, [image, count, from, to]);
  return (
    <div className="florist">
      <canvas
        aria-label={count + " flowers for " + to}
        width="1400"
        height="1284"
        ref={canvas}
      />
      <p key={count} aria-live="polite">
        {flowerWords[count - 1]}
      </p>
      <button
        className="glassBtn"
        disabled={!image}
        onClick={() =>
          count < 6 ? set(count + 1) : download(canvas.current, "Flowers")
        }
      >
        <Flower2 />
        {count < 6 ? "Grow a flower · " + count + "/6" : "Save bouquet"}
      </button>
      {count === 6 && (
        <button onClick={() => set(1)} aria-label="Grow again">
          <RotateCcw />
        </button>
      )}
    </div>
  );
}

// Wrap without splitting a Telugu grapheme or an emoji sequence.
export function wrap(ctx, text, width) {
  const lines = [];
  const segmenter = Intl.Segmenter
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;
  for (const paragraph of text.trim().split("\n")) {
    let line = "";
    for (const word of paragraph.split(/\s+/)) {
      const candidate = line ? line + " " + word : word;
      if (ctx.measureText(candidate).width <= width) {
        line = candidate;
        continue;
      }
      if (line) lines.push(line);
      line = "";
      if (ctx.measureText(word).width <= width) {
        line = word;
        continue;
      }
      const units = segmenter
        ? [...segmenter.segment(word)].map((x) => x.segment)
        : [...word];
      for (const glyph of units) {
        if (ctx.measureText(line + glyph).width > width) {
          lines.push(line);
          line = "";
        }
        line += glyph;
      }
    }
    lines.push(line);
  }
  return lines;
}
export function SaveLetter({ s, art }) {
  const [working, set] = useState(false);
  async function save() {
    set(true);
    try {
      const image = new Image();
      image.src = art;
      await Promise.all([image.decode(), document.fonts.ready]);
      const c = document.createElement("canvas"),
        ctx = c.getContext("2d");
      c.width = 1080;
      let font = 40,
        lines;
      do {
        ctx.font = font + "px Georgia,serif";
        lines = wrap(ctx, s.letter.replace(/\n{3,}/g, "\n\n"), 878);
        if (lines.length * font * 1.55 <= 12300 || font <= 22) break;
        font -= 2;
      } while (true);
      const step = Math.ceil(font * 1.55);
      c.height = 820 + step * lines.length;
      ctx.fillStyle = "#fff9ef";
      ctx.fillRect(0, 0, c.width, c.height);
      const h = Math.min(image.height, (image.width * 410) / 1080);
      ctx.drawImage(
        image,
        0,
        (image.height - h) * 0.5,
        image.width,
        h,
        0,
        0,
        1080,
        410,
      );
      ctx.strokeStyle = "#d9b58e";
      ctx.lineWidth = 2;
      ctx.strokeRect(30, 30, 1020, c.height - 60);
      ctx.fillStyle = "#933758";
      ctx.font = "italic 68px Georgia,serif";
      ctx.fillText("Dear " + s.to + ",", 100, 545, 870);
      ctx.fillStyle = "#351d2e";
      ctx.font = font + "px Georgia,serif";
      lines.forEach((line, i) => ctx.fillText(line, 100, 640 + step * i, 878));
      ctx.fillStyle = "#933758";
      ctx.font = "700 65px Caveat, cursive";
      ctx.fillText("— " + s.from, 100, c.height - 104, 870);
      download(c, "NeeKosam-letter");
    } catch {
      alert("Couldn’t save this image. Try printing the letter instead.");
    } finally {
      set(false);
    }
  }
  return (
    <button className="saveLetter" disabled={working} onClick={save}>
      <Download /> {working ? "Preparing…" : "Save my letter"}
    </button>
  );
}
export function Butterfly({ index }) {
  return (
    <svg
      className="wings"
      style={{ "--tint": ["#ffbb81", "#ff94bf", "#c5a4ff"][index % 3] }}
      viewBox="-52 -42 104 84"
      aria-hidden="true"
    >
      {[-1, 1].map((k) => (
        <g key={k} transform={"scale(" + k + " 1)"}>
          <g className="wing">
            <path
              d="M0 8 C10 -32 59 -56 48 -19 C45 -9 39 0 26 4 C49 14 33 38 21 32 C8 27 4 16 0 8Z"
              fill="var(--tint)"
              stroke="#ffedcb"
              strokeWidth="1.5"
            />
            <path
              d="M1 6 Q23 -13 45 -30 M2 6 Q18 -3 39 -6 M3 8 Q19 12 27 29 M2 6 L29 4"
              fill="none"
              stroke="#fff5c5"
              opacity=".95"
            />
            <circle cx="39" cy="-19" r="3.5" fill="#fff7df" />
            <circle cx="27" cy="17" r="3" fill="#fff7df" />
          </g>
          <path
            d="M0 16 Q0 -10 8 -15"
            fill="none"
            stroke="#ffedc2"
            strokeWidth="2"
          />
        </g>
      ))}
    </svg>
  );
}
