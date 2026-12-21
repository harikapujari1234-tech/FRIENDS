import React, { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import {
  Copy,
  Check,
  Download,
  Eye,
  Mail,
  RefreshCw,
  Share2,
  Trash2,
  LockKeyhole,
  Printer,
} from "lucide-react";

const designs = [
  ["Rose Heart", "#a62745", "/stationery0.webp", "#881d37"],
  ["Moonlight", "#372156", "/twilight.webp", "#fff0da"],
  ["Golden Luxury", "#c7974d", "/stationery1.webp", "#f5d498"],
  ["Minimal Heart", "#291929", null, "#41112e"],
  ["Polaroid", "#db929b", "/terrace.webp", "#482235"],
  ["Telugu Prema", "#ba451e", "/stationery2.webp", "#8c2b0f"],
  ["Love Letter", "#c56656", "/letter.webp", "#63352d"],
];
function cover(ctx, img, w, h, dx = 0.5, dy = 0.5) {
  const factor = Math.max(w / img.width, h / img.height);
  const sw = w / factor,
    sh = h / factor;
  ctx.drawImage(
    img,
    (img.width - sw) * dx,
    (img.height - sh) * dy,
    sw,
    sh,
    0,
    0,
    w,
    h,
  );
}
async function card(url, story, style, personal) {
  const [, accent, bg, ink] = designs[style];
  const card = document.createElement("canvas");
  card.width = 1080;
  card.height = 1920;
  const ctx = card.getContext("2d");
  const photo = style === 4 && story.photos[0]?.url;
  const img = new Image();
  if (bg) img.src = photo || bg;
  const [qr] = await Promise.all([
    QRCode.toCanvas(url, {
      width: 496,
      margin: 5,
      errorCorrectionLevel: "H",
      color: { dark: "#200f21", light: "#ffffff" },
    }),
    bg ? img.decode() : null,
    document.fonts.load("700 65px Caveat"),
    document.fonts.load("italic 102px 'Playfair Display Variable'"),
  ]);
  ctx.fillStyle = "#fff9f1";
  ctx.fillRect(0, 0, 1080, 1920);
  if (style === 4) {
    ctx.save();
    ctx.translate(52, 52);
    cover(ctx, img, 976, 522, photo ? 0.5 : 0.82, photo ? 0.48 : 0.2);
    ctx.restore();
  } else if (style === 1 || style === 6) {
    cover(ctx, img, 1080, 1920, style === 1 ? 0.78 : 0.5);
    const wash = ctx.createLinearGradient(0, 0, 0, 1920);
    const rgb = style === 1 ? "14,9,38" : "255,243,225";
    for (let [stop, a] of [
      [0, 0.24],
      [0.25, 0.94],
      [0.7, 0.94],
      [1, 0.28],
    ])
      wash.addColorStop(stop, "rgba(" + rgb + "," + a + ")");
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, 1080, 1920);
  } else if (bg)
    ctx.drawImage(img, 4, 0, img.width - 8, img.height, 0, 0, 1080, 1920);
  if (style === 0 || style === 2) {
    // Soften the ornament behind the signature, keeping the corners intact.
    ctx.save();
    ctx.translate(540, 1570);
    ctx.scale(1, 0.37);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 500);
    const paper = style === 0 ? "#fff2dc" : "#0a152c";
    glow.addColorStop(0.62, paper + "f5");
    glow.addColorStop(1, paper + "00");
    ctx.fillStyle = glow;
    ctx.fillRect(-500, -500, 1000, 1000);
    ctx.restore();
  }
  ctx.strokeStyle = style === 1 ? "#ffefdca8" : "#bd914fb0";
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, 1020, 1860);
  ctx.textAlign = "center";
  function line(value, y, font, w = 810) {
    ctx.fillStyle = ink;
    ctx.font = font;
    ctx.fillText(value, 540, y, w);
  }
  const offset = style === 4 ? 205 : 0;
  ctx.translate(0, offset);
  line(
    personal ? "For " + story.to : "For you",
    488,
    "italic 102px 'Playfair Display Variable', Georgia,serif",
    style === 0 ? 660 : 804,
  );
  line(
    style === 5 ? "నీ కోసం" : "A   L E T T E R   A W A I T S",
    566,
    style === 5 ? "46px sans-serif" : "600 26px 'DM Sans Variable',sans-serif",
  );
  const heart = new Path2D(
    "M540 1436 C442 1352 69 1122 69 887 C69 632 338 560 540 693 C742 560 1011 632 1011 887 C1011 1122 638 1352 540 1436Z",
  );
  ctx.fillStyle = accent;
  ctx.fill(heart);
  ctx.save();
  ctx.translate(540, 1020);
  ctx.scale(0.965, 0.965);
  ctx.translate(-540, -1020);
  ctx.strokeStyle = "#fff1d7b0";
  ctx.lineWidth = 2;
  ctx.stroke(heart);
  ctx.restore();
  ctx.drawImage(qr, 292, 750);
  ctx.font = "58px Georgia";
  ctx.fillStyle = "#ffedda";
  ctx.fillText("♥", 540, 1335);
  line("Scan to open", 1510, "italic 54px Georgia,serif", 570);
  line(
    personal ? "With love, " + story.from : "NeeKosam",
    1610,
    "700 65px Caveat,cursive",
    style === 0 ? 560 : 705,
  );
  return card;
}

export function Delivery({ id, owner, api, go, valid }) {
  const url = location.origin + location.pathname + "#gift/" + id;
  const [gift, setGift] = useState(),
    [design, choose] = useState(0),
    [personal, setPersonal] = useState(true);
  const [reply, load] = useState({}),
    [status, say] = useState(""),
    [err, fail] = useState(""),
    [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false),
    [file, setFile] = useState(null);
  const canvas = useRef(null);
  async function refresh() {
    try {
      const r = await api(id + "/inbox", { owner });
      load(r);
      say(r.note ? "Reply loaded" : "No reply yet.");
    } catch (e) {
      say(e.message);
    }
  }
  async function remove() {
    if (!confirm("Permanently delete the gift and reply?")) return;
    try {
      await api(id + "/delete", { owner });
      localStorage.removeItem("gift:" + id);
      go("mine");
    } catch (e) {
      say(e.message);
    }
  }
  useEffect(() => {
    async function init() {
      try {
        const r = await api(id + "/inbox", { owner });
        if (r.question) throw Error("Check your management link.");
        load(r);
        const { story } = await api(id + "/open", { owner });
        if (!story) throw Error("Open the original management link.");
        choose([0, 1, 6, 5, 0, 2, 0, 1, 2, 6][story.theme] || 0);
        setGift(story);
      } catch (e) {
        fail(e.message);
      }
    }
    init();
  }, [id, owner]);
  useEffect(() => {
    if (!gift) return;
    let live = true;
    setFile(null);
    setReady(false);
    say("");
    card(url, gift, design, personal)
      .then((result) => {
        if (!live) return;
        canvas.current.getContext("2d").drawImage(result, 0, 0);
        setReady(true);
        if (navigator.canShare)
          result.toBlob((blob) => {
            if (!blob || !live) return;
            const f = new File([blob], "NeeKosam.png", { type: "image/png" });
            if (navigator.canShare({ files: [f] })) setFile(f);
          });
      })
      .catch(
        () =>
          live &&
          say(
            "We couldn’t draw that card. Try another design or copy the link.",
          ),
      );
    return () => {
      live = false;
    };
  }, [design, personal, gift, url]);
  function save() {
    const a = document.createElement("a");
    a.href = canvas.current.toDataURL();
    a.download = "NeeKosam.png";
    a.click();
  }
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
      if (value === url) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
      say(
        value === url
          ? "Gift link copied."
          : "Management link copied. Keep it private.",
      );
    } catch {
      prompt("Copy link", value);
    }
  }
  if (err || !gift)
    return (
      <section className="panel">
        <h3>{err || "Sealing your letter…"}</h3>
        {err && <a href="#mine">My surprises</a>}
      </section>
    );
  return (
    <section className="dispatch">
      <div className="postcard">
        <canvas
          width={1080}
          height={1920}
          ref={canvas}
          role="img"
          aria-label="Your QR invitation"
          style={{ opacity: ready ? 1 : 0 }}
        />
        {!ready && <span>Preparing card…</span>}
      </div>
      <div className="dispatchTools">
        <div className="label">SIGNED & SEALED</div>
        <h2>
          Ready for <em>{gift.to}.</em>
        </h2>
        <p>Send the link now, or tuck a printed card inside a real letter.</p>
        <div className="linkLine">
          <input
            readOnly
            value={url}
            aria-label="Gift link"
            onFocus={(e) => e.target.select()}
          />
          <button className="primary" onClick={() => copy(url)}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy link"}
          </button>
        </div>
        <div className="postActions">
          <a href={url} target="_blank" rel="noreferrer">
            <Eye />
            Open gift
          </a>
          {navigator.share && (
            <button onClick={() => navigator.share({ url }).catch(() => {})}>
              <Share2 />
              Share link
            </button>
          )}
        </div>
        <hr />
        <h3>Choose a card</h3>
        <div className="stamps">
          {designs.map(([name, col, bg], i) => (
            <button
              key={name}
              aria-label={name}
              aria-pressed={design === i}
              title={name}
              onClick={() => choose(i)}
              style={{
                backgroundColor: col,
                backgroundImage: bg
                  ? 'url("' +
                    (i === 4 && gift.photos[0] ? gift.photos[0].url : bg) +
                    '")'
                  : "none",
              }}
            >
              {i === design && <Check />}
            </button>
          ))}
        </div>
        <div className="personalize">
          <strong>{designs[design][0]}</strong>
          <label>
            <input
              type="checkbox"
              checked={personal}
              onChange={(e) => setPersonal(e.target.checked)}
            />
            Include names
          </label>
        </div>
        {design === 4 && gift.photos[0] && (
          <small>The first photo is visible to anyone who sees the card.</small>
        )}
        <div className="row">
          <button disabled={!ready} className="outline" onClick={save}>
            <Download />
            Save QR
          </button>
          {file && (
            <button
              onClick={() => navigator.share({ files: [file] }).catch(() => {})}
            >
              <Share2 />
              Share card
            </button>
          )}
          <button disabled={!ready} onClick={() => window.print()}>
            <Printer />
            Print
          </button>
        </div>
        <p role="status">{status}</p>
        {/localhost|127\.0\.0\.1/.test(url) && (
          <p>Local preview only. Use your deployed site for phone access.</p>
        )}
        <div className="inbox">
          <Mail />
          <div>
            <strong>Their reply</strong>
            <p>{reply.note || "Their message will appear here."}</p>
            {valid(reply.voice) && <audio controls src={reply.voice} />}
          </div>
          <button aria-label="Refresh replies" onClick={refresh}>
            <RefreshCw />
          </button>
        </div>
        <details>
          <summary>
            <LockKeyhole /> Manage surprise
          </summary>
          <p>
            Keep this page private. Save its management link to read replies or
            delete the gift on another device.
          </p>
          <button onClick={() => copy(location.href)}>
            Copy management link
          </button>
          <button onClick={remove}>
            <Trash2 />
            Delete
          </button>
        </details>
      </div>
    </section>
  );
}
