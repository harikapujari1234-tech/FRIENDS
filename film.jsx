import React, { useState, useRef, useEffect } from "react";
import { Film, X, Download, Play } from "lucide-react";
import { wrap } from "./keepsakes.jsx";

const W = 720,
  H = 1280;
function scenes(s, base, demo) {
  const list = [
    [base, "A LETTER FOR", s.to],
    s.first && [base, "A MOMENT I KEEP", s.first],
    ...s.photos
      .slice(0, 3)
      .map(({ url, text }) => [url, "THROUGH MY EYES", text || s.to, true]),
    s.why && [
      base,
      "ONE THING I LOVE",
      s.why.split("\n").find((x) => x.trim()),
    ],
    s.future && [demo ? "/rain-story1.webp" : base, "SOMEDAY", s.future],
    [base, "WITH LOVE FROM " + s.from, s.end || s.to],
  ].filter((a) => a && a[2]);
  return list;
}
async function frame([url, label, text, photo]) {
  const image = new Image();
  image.src = url;
  await image.decode();
  const layer = document.createElement("canvas");
  layer.width = W;
  layer.height = H;
  const c = layer.getContext("2d");
  const scale = Math.max(W / image.width, H / image.height);
  const w = image.width * scale,
    h = image.height * scale;
  c.drawImage(image, (W - w) * (photo ? 0.5 : 0.76), (H - h) * 0.42, w, h);
  const grad = c.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, photo ? "#0c091bca" : "#0c091b22");
  grad.addColorStop(0.35, photo ? "#0c091bdd" : "#0c091b10");
  grad.addColorStop(0.7, "#100c23eb");
  grad.addColorStop(1, "#100c23");
  c.fillStyle = grad;
  c.fillRect(0, 0, W, H);
  if (photo) {
    const factor = Math.min(602 / image.width, 650 / image.height);
    const a = image.width * factor,
      b = image.height * factor;
    c.translate(W / 2, 405);
    c.rotate(-0.046);
    c.fillStyle = "#fff7e8";
    c.fillRect(-a / 2 - 12, -b / 2 - 12, a + 24, b + 60);
    c.drawImage(image, -a / 2, -b / 2, a, b);
  }
  const font = text.length < 25 ? 69 : text.length < 70 ? 53 : 40;
  c.font = "italic " + font + "px 'Playfair Display Variable',Georgia,serif";
  let lines = wrap(c, text.slice(0, 420), 598);
  const steps = Math.floor(358 / (font * 1.35));
  if (lines.length > steps) {
    lines = lines.slice(0, steps);
    lines[steps - 1] = lines[steps - 1].trimEnd() + "…";
  }
  return { layer, label, lines, font };
}
function paint(c, f, t) {
  const { layer, label, lines, font } = f;
  c.fillStyle = "#100c23";
  c.fillRect(0, 0, W, H);
  c.globalAlpha = Math.min(1, t * 9, (1 - t) * 9);
  c.drawImage(layer, 0, 0);
  c.font = "bold 22px 'DM Sans Variable',sans-serif";
  c.textAlign = "center";
  const y = 1015 - lines.length * font * 0.665;
  c.fillStyle = "#ffcfaf";
  c.fillText(label, 360, y - 38, 590);
  c.fillStyle = "#fff5e9";
  c.font = "italic " + font + "px 'Playfair Display Variable',Georgia,serif";
  lines.forEach((line, i) =>
    c.fillText(line, 360, y + font * (0.7 + 1.33 * i), 606),
  );
  c.font = "30px Georgia";
  c.fillStyle = "#ffb4b9";
  c.fillText("♥", 360, 1220);
  for (let i = 0; i < 28; i++) {
    const x = ((i * 163) % 720) + Math.sin(t * 4 + i) * 9;
    c.globalAlpha = Math.sin(t * Math.PI) * (0.25 + 0.22 * Math.sin(t * 9 + i));
    c.fillStyle = "#ffe3ac";
    c.beginPath();
    c.arc(x, ((i * 73) % 960) - t * 90, 1 + (i % 3), 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;
}
function mime(sound) {
  const types = sound
    ? [
        "video/mp4;codecs=avc1.42E01F,mp4a.40.2",
        "video/webm;codecs=vp8,opus",
        "video/mp4",
        "video/webm",
      ]
    : [
        "video/mp4;codecs=avc1.42E01F",
        "video/webm;codecs=vp8",
        "video/mp4",
        "video/webm",
      ];
  return types.find((t) => window.MediaRecorder?.isTypeSupported(t));
}

export function FilmStudio({ s, art, demo, quiet }) {
  const dialog = useRef(),
    screen = useRef(),
    job = useRef(null);
  const [state, set] = useState("idle"),
    [result, finish] = useState(),
    [progress, report] = useState(0);
  const shots = scenes(s, art, demo);
  const [music, change] = useState(s.sound !== "Silent");
  useEffect(
    () => () => {
      job.current?.abort();
    },
    [],
  );
  useEffect(
    () => () => {
      if (result) URL.revokeObjectURL(result.url);
    },
    [result],
  );
  const offline = !!window.VideoEncoder && (!music || !!window.AudioEncoder);
  const supported =
    offline || (!!HTMLCanvasElement.prototype.captureStream && !!mime(music));
  function cancel() {
    job.current?.abort();
    job.current = null;
    if (!result) set("idle");
  }
  async function start() {
    const task = new AbortController();
    job.current = task;
    const { signal } = task;
    report(0);
    set("loading");
    let sound, stream, recorder, raf;
    function release() {
      cancelAnimationFrame(raf);
      if (recorder?.state === "recording") recorder.stop();
      stream?.getTracks().forEach((t) => t.stop());
      sound?.close().catch(() => {});
    }
    signal.addEventListener("abort", release, { once: true });
    function failed() {
      if (!signal.aborted) {
        task.abort();
        set("error");
      }
    }
    try {
      if (music) {
        sound = new AudioContext();
        await sound.resume();
      }
      signal.throwIfAborted();
      const audio = music
        ? await sound.decodeAudioData(
            await (await fetch("/five-minutes.mp3", { signal })).arrayBuffer(),
          )
        : null;
      await document.fonts.ready;
      const frames = [];
      for (const shot of shots) {
        signal.throwIfAborted();
        frames.push(await frame(shot));
      }
      signal.throwIfAborted();
      const canvas = screen.current,
        ctx = canvas.getContext("2d", { willReadFrequently: true });
      const duration = frames.length * 4;
      function done(blob) {
        if (signal.aborted) return;
        finish({
          url: URL.createObjectURL(blob),
          ext: blob.type.includes("mp4") ? "mp4" : "webm",
        });
        set("done");
        task.abort();
      }
      function draw(sec) {
        paint(ctx, frames[Math.floor(sec / 4)], (sec % 4) / 4);
        report(Math.floor((sec / duration) * 100));
      }
      if (offline) {
        const { encode } = await import("./encode.js");
        signal.throwIfAborted();
        set("rendering");
        const blob = await encode(canvas, audio, duration, draw, signal);
        signal.throwIfAborted();
        if (blob) return done(blob);
      }
      stream = canvas.captureStream(24);
      let source;
      if (sound) {
        const out = sound.createMediaStreamDestination(),
          gain = sound.createGain();
        source = sound.createBufferSource();
        source.buffer = audio;
        source.connect(gain);
        gain.connect(out);
        gain.gain.setValueAtTime(0.85, sound.currentTime);
        gain.gain.setValueAtTime(0.85, sound.currentTime + duration - 2);
        gain.gain.linearRampToValueAtTime(0, sound.currentTime + duration);
        stream.addTrack(out.stream.getAudioTracks()[0]);
      }
      recorder = new MediaRecorder(stream, {
        mimeType: mime(music),
        videoBitsPerSecond: 3200000,
      });
      let chunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      recorder.onerror = failed;
      recorder.onstop = () => {
        if (signal.aborted) return;
        if (!chunks.length) return failed();
        const type = recorder.mimeType.split(";")[0];
        done(new Blob(chunks, { type }));
      };
      const hidden = () => {
        if (document.hidden) failed();
      };
      document.addEventListener("visibilitychange", hidden, { signal });
      recorder.start();
      source?.start();
      set("rendering");
      const begin = performance.now();
      let lastFrame = -1;
      function tick(now) {
        if (signal.aborted) return;
        const sec = Math.max(0, (now - begin) / 1000);
        if (sec >= duration) {
          recorder.stop();
          return;
        }
        const index = Math.floor(sec * 24);
        if (lastFrame !== index) {
          lastFrame = index;
          draw(sec);
        }
        raf = requestAnimationFrame(tick);
      }
      tick(begin);
    } catch (error) {
      if (!signal.aborted) console.error(error);
      failed();
    }
  }
  return (
    <>
      <button
        className="glassBtn cinemaBtn"
        onClick={() => {
          quiet();
          dialog.current.showModal();
        }}
      >
        <Film />
        Our little film
      </button>
      <dialog ref={dialog} className="maker" onClose={cancel}>
        <button
          aria-label="Close film"
          className="closeFilm"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <h3>Our little film</h3>
        {state === "done" ? (
          <>
            <video src={result.url} controls playsInline preload="metadata" />
            <a
              className="primary"
              download={"NeeKosam." + result.ext}
              href={result.url}
            >
              <Download />
              Save film
            </a>
          </>
        ) : (
          <>
            <canvas
              width={W}
              height={H}
              ref={screen}
              hidden={state !== "rendering"}
            />
            {state === "loading" || state === "rendering" ? (
              <p>
                {state === "loading"
                  ? "Preparing your scenes…"
                  : progress + "% · Keep this tab open"}
              </p>
            ) : (
              <>
                <p>
                  A {shots.length * 4}-second vertical film with your names,
                  selected words and{" "}
                  {s.photos.length ? "up to three photos" : "illustrations"}.
                  Made on this device.
                </p>
                {state === "error" && (
                  <p role="alert">
                    Export interrupted. Stay on this screen or try without
                    music.
                  </p>
                )}
                <label>
                  <input
                    type="checkbox"
                    checked={music}
                    onChange={(e) => change(e.target.checked)}
                  />{" "}
                  Include NeeKosam piano music
                </label>
                {supported ? (
                  <button className="primary" onClick={start}>
                    <Play />
                    Create film
                  </button>
                ) : (
                  <p>
                    This browser cannot record this format. Try a recent Chrome
                    or Safari.
                  </p>
                )}
              </>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
