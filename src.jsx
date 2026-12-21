import { message, styles } from "./messages.js";
import React, {
  useState as state,
  useEffect as effect,
  useRef as ref,
} from "react";
import { createRoot } from "react-dom/client";
import {
  Heart,
  ArrowRight,
  Play,
  Mail,
  Music,
  VolumeX,
  X,
  ChevronLeft,
  Mic,
  Menu,
  Camera,
  Palette,
  Send,
  LockKeyhole,
  RotateCcw,
  Headphones,
} from "lucide-react";
import { Delivery } from "./gifts.jsx";
import { FilmStudio } from "./film.jsx";

import confetti from "canvas-confetti";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/playfair-display";
import "@fontsource/caveat/700.css";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./style.css";
import "./cinema.css";
import "./atelier.css";
import "./chapters.css";
import { moments } from "./moments.js";
import {
  Meanings,
  Someday,
  Dates,
  Sampler,
  MomentEditor,
} from "./chapters.jsx";
import { Pulse, Seal, Bouquet, SaveLetter, Butterfly } from "./keepsakes.jsx";
const themes = [
  "Sunset Love",
  "Moonlight",
  "Love Letters",
  "Telugu Prema",
  "Cherry Blossom",
  "Vintage Cinema",
  "Butterfly Garden",
  "Rainy Evening",
  "Cosmic Love",
  "Cute Love",
];
const images = [
  "love",
  "twilight",
  "letter",
  "terrace",
  "blossom",
  "cinema",
  "garden",
  "monsoon",
  "cosmos",
  "cute",
  "moon",
];
const art = (i) => "/" + images[i] + ".webp";
const games = [
  "Heartbeat",
  "Butterflies",
  "Photo puzzle",
  "Star wishes",
  "Magic mirror",
  "Bouquet",
  "Wipe the mist",
  "Candles",
  "Piano",
  "Little movie",
];
const letters = [
  "you miss me",
  "you feel low",
  "you can’t sleep",
  "we disagree",
  "you need courage",
  "it’s your birthday",
];
const occasions = [
  "Just because",
  "Anniversary",
  "Birthday",
  "Proposal",
  "Valentine’s Day",
  "A fresh start",
];
const endings = [
  "I love you",
  "Happy anniversary",
  "Happy birthday",
  "Will you marry me?",
  "Be my Valentine?",
  "Can we start again?",
];
const demo = {
  theme: 7,
  meanings: [
    "I passed our little tiffin place today. Without thinking, I ordered two plates. I sat there smiling at the extra dosa.",
    "That night I watched the bus turn the corner. Then I walked all the way home in the rain, holding a perfectly good umbrella.",
    "Nuvvu ‘sare, untaanu’ annappudu, inko aidhu nimishaalu nee gonthu vinaalani naaku. Anduke prathi saari ‘inka cheppu’ antaanu.",
  ],
  postcard:
    "The rain woke us up early. You made chai and I took our cups out to the balcony. A bus went by, and we both started laughing. All those years ago, I wished for five more minutes. Look at us now. We have the whole Sunday.",
  dates: [
    "Meet me at our old bus stop. This time, let’s miss three.",
    "Call me when it rains. We’ll make chai in two kitchens and sit by the windows.",
    "Let’s take the last bus to the end of the line, just to sit together a little longer.",
  ],
  to: "Siri",
  from: "Arjun",
  date: "2024-08-14",
  occasion: occasions[0],
  first:
    "That rainy evening, we shared one umbrella and missed two buses. I was hoping we’d miss a third.",
  why: "How you noticed my wet shoulder and pulled me closer.\nThe way you say ‘inka cheppu’ when I think I’ve talked too much.\nThat little laugh I hear just before you say goodbye.",
  future:
    "A little balcony, two cups of chai and a rainy Sunday. This time we’ll have nowhere else to be.",
  letter:
    "Do you remember asking me why I was smiling when we missed that bus? I said it was because of the rain.\n\nNijam cheppaalaa? Aa roju bus vachesthe nuvvu vellipothaav kadhaa. Anduke inkonchem sepu raakoodadani korukunnaa.\n\nI still feel that way. Even after a whole evening with you, when you turn to leave, there’s a part of me hoping you’ll turn back and say, ‘Inko aidhu nimishaalu?’",
  end: "Five more minutes, Siri? ♥",
  photos: [
    {
      url: "/rain-story0.webp",
      text: "I should have been looking out for the bus. I was trying to remember exactly how you looked at me.",
    },
  ],
  games: ["Heartbeat", "Butterflies", "Bouquet"],
  notes: [
    "If it starts to rain, call me. We can leave the windows open and listen together.",
    "You can call and say nothing. I’ll tell you about my day until you feel like talking, or until you fall asleep.",
  ],
  sound: "Soft piano",
};
const blank = {
  theme: 0,
  photos: [],
  games: ["Heartbeat", "Bouquet"],
  notes: [],
  occasion: occasions[0],
  sound: "Soft piano",
};
const valid = (s, k = "audio") =>
  typeof s === "string" &&
  (s.startsWith("data:" + k + "/") ||
    (k === "image" && images.some((x) => s === "/" + x + ".webp")))
    ? s
    : undefined;
async function api(path, body = {}) {
  const r = await fetch("/api/" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok)
    throw Error(
      {
        404: "This surprise is missing or has been removed.",
        413: "Please use smaller files.",
        429: "Too many requests. Try again later.",
      }[r.status] || "Could not connect. Check your server and try again.",
    );
  return r.json();
}
function go(hash) {
  location.hash = hash;
  window.scrollTo(0, 0);
}
function Brand() {
  return (
    <a className="brand" href="#home">
      <img src="/heart.svg" alt="" />
      NeeKosam
    </a>
  );
}
function Header({ start = () => go("create") }) {
  const [menu, set] = state(false);
  return (
    <header>
      <Brand />
      <nav className={menu ? "show" : ""} onClick={() => set(false)}>
        <a href="#how">How it works</a>
        <a href="#themes">Themes</a>
        <a href="#faq">FAQ</a>
      </nav>
      <a className="mine" href="#mine">
        <Mail />
        My surprises
      </a>
      <button className="primary small" onClick={start}>
        Create surprise <ArrowRight />
      </button>
      <button
        aria-expanded={menu}
        className="hamb"
        aria-label="Menu"
        onClick={() => set(!menu)}
      >
        <Menu />
      </button>
    </header>
  );
}
function Themes({ selected, pick, all }) {
  return (
    <div className="cards">
      {themes.slice(0, pick || all ? 10 : 4).map((n, i) => (
        <button
          key={n}
          aria-pressed={pick ? selected === i : undefined}
          className={"theme t" + i + (selected === i ? " chosen" : "")}
          onClick={() => (pick ? pick(i) : go("create/" + i))}
        >
          <img src={art(i)} alt="" />
          <span>
            {n} {selected === i ? "✓" : <ArrowRight />}
          </span>
        </button>
      ))}
    </div>
  );
}
function Lights() {
  return (
    <div aria-hidden="true" className="lights">
      {Array.from({ length: 32 }, (_, i) => (
        <b
          key={i}
          style={{
            left: ((i * 37) % 99) + "%",
            top: ((i * 23) % 96) + "%",
            animationDelay: -i * 0.87 + "s",
          }}
        />
      ))}
    </div>
  );
}
const covers = [3, 1, 7];
function Home() {
  const [cover, slide] = state(0);
  const theme = covers[cover];
  const start = () => go("create/" + theme);
  const swipe = ref(null);
  const change = (by) =>
    slide((prev) => (prev + by + covers.length) % covers.length);

  const [all, expand] = state(false),
    [playing, toggle] = state(false);
  const track = ref();
  function listen() {
    if (playing) {
      track.current.pause();
      toggle(false);
    } else {
      track.current.volume = 0.65;
      track.current
        .play()
        .then(() => toggle(true))
        .catch(() => toggle(false));
    }
  }
  return (
    <div className="landing">
      <audio src="/five-minutes.mp3" ref={track} preload="none" loop />
      <Header start={start} />
      <main
        className={"hero hero" + theme}
        onTouchStart={(e) => {
          swipe.current = e.touches[0];
        }}
        onTouchEnd={(e) => {
          let a = swipe.current,
            b = e.changedTouches[0];
          if (
            a &&
            Math.abs(b.clientX - a.clientX) > 65 &&
            Math.abs(b.clientY - a.clientY) < 42
          )
            change(a.clientX > b.clientX ? 1 : -1);
          swipe.current = null;
        }}
      >
        <div className="wall" key={theme}>
          <img src={art(theme)} fetchPriority="high" alt="" />
          {theme === 7 ? (
            <div className="drizzle" aria-hidden="true" />
          ) : (
            <Lights />
          )}
          {theme === 3 && (
            <div className="petals" aria-hidden="true">
              {Array.from({ length: 13 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    left: ((i * 23) % 97) + "%",
                    animationDuration: 9 + (i % 6) + "s",
                    animationDelay: -i * 2.7 + "s",
                  }}
                />
              ))}
            </div>
          )}
        </div>
        <div className="intro">
          <div className="tag">
            <span lang="te">నీ కోసం</span>
            <b>✦</b> JUST FOR YOU
          </div>
          <h1>
            For the one
            <br />
            <em>you call home.</em>
          </h1>
          <p>
            Make a love letter they can step inside. Bring your photos, voice
            and memories together, then send it with a link or a heart-shaped
            QR.
          </p>
          <div className="row">
            <button className="primary" onClick={start}>
              <Mail />
              Create a surprise <ArrowRight />
            </button>
            <button className="outline" onClick={() => go("demo")}>
              <Play fill="currentColor" />
              View demo
            </button>
          </div>
          <small>
            <LockKeyhole /> Private link <i /> No sign-up needed
          </small>
        </div>
        <div className="scenes" role="group" aria-label="Featured themes">
          <button aria-label="Previous scene" onClick={() => change(-1)}>
            <ChevronLeft />
          </button>
          <div aria-live="polite">
            <span>0{cover + 1}</span>
            <div className="lines">
              {covers.map((t, i) => (
                <button
                  key={t}
                  title={themes[t]}
                  aria-label={"Show " + themes[t]}
                  aria-pressed={cover === i}
                  onClick={() => slide(i)}
                />
              ))}
            </div>
            {themes[theme]}
          </div>
          <button aria-label="Next scene" onClick={() => change(1)}>
            <ChevronLeft />
          </button>
        </div>
        <button className="sound" aria-pressed={playing} onClick={listen}>
          {playing ? (
            <span className="waves" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          ) : (
            <VolumeX />
          )}
          {playing ? "Sound on" : "Sound off"}
        </button>
      </main>
      <section id="themes">
        <div className="collection">
          <div>
            <div className="label">THE THEME COLLECTION</div>
            <h2>
              Set the <em>scene</em>
            </h2>
          </div>
          <button aria-expanded={all} onClick={() => expand(!all)}>
            {all ? "Show fewer" : "View all 10 themes"} <ArrowRight />
          </button>
        </div>
        <Themes all={all} />
      </section>
      <section className="featured">
        <div className="drizzle" aria-hidden="true" />
        <div className="kicker">
          <b /> A story from Hyderabad
        </div>
        <h2>
          Five more <em>minutes.</em>
        </h2>
        <p>
          “That rainy evening, we shared one umbrella and missed two buses. I
          was hoping we’d miss a third.”
        </p>
        <button className="primary" onClick={() => go("demo")}>
          <Play fill="currentColor" /> Open Arjun’s letter
        </button>
      </section>
      <Sampler />
      <section id="how">
        <div className="label">HOW IT WORKS</div>
        <h2>
          From you, <em>with love</em>
        </h2>
        <div className="steps">
          {[
            [Palette, "Pick a theme", "Set the mood with artwork and music."],
            [
              Camera,
              "Tell your story",
              "Add memories, a voice note and hidden messages.",
            ],
            [
              Send,
              "Share the surprise",
              "Send a link or print a heart QR for them to scan.",
            ],
          ].map(([Icon, title, body]) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              {body}
            </article>
          ))}
        </div>
        <button className="primary" onClick={() => go("create")}>
          Start creating <Heart />
        </button>
      </section>
      <section id="faq">
        <h2>
          Before you <em>send</em>
        </h2>
        {[
          [
            "Who can open my surprise?",
            "Anyone with the link or QR can open it. Add a secret question for an extra check. Content is stored on the host, accessible to its operator.",
          ],
          [
            "Can I write in Telugu?",
            "Yes! Type in Telugu, English, or a little of both.",
          ],
          [
            "Where do I see replies?",
            "Open My surprises in this browser. Save your management link before clearing browser data. Each gift accepts one reply.",
          ],
          [
            "How long will it last?",
            "Until you delete it or the server storage is removed. Downloaded copies stay with their owners.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            {a}
          </details>
        ))}
      </section>
      <footer>
        <Brand /> Made with love · ప్రేమతో
      </footer>
    </div>
  );
}
function Field({ title, value, onChange, large = false, ...p }) {
  let C = large ? "textarea" : "input";
  return (
    <label>
      {title}
      <C
        maxLength={large ? 3000 : 100}
        rows={4}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        {...p}
      />
    </label>
  );
}
function read(f) {
  return new Promise((ok, no) => {
    let r = new FileReader();
    r.onload = () => ok(r.result);
    r.onerror = no;
    r.readAsDataURL(f);
  });
}
async function photo(f) {
  let img = new Image();
  img.src = await read(f);
  await img.decode();
  let c = document.createElement("canvas"),
    s = Math.min(1, 1440 / Math.max(img.width, img.height));
  c.width = img.width * s;
  c.height = img.height * s;
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return { url: c.toDataURL("image/jpeg", 0.82) };
}
function Record({ value, set }) {
  const rec = ref(),
    [active, toggle] = state(false);
  effect(
    () => () => {
      rec.current?.stream.getTracks().forEach((t) => t.stop());
    },
    [],
  );
  async function start() {
    if (active) {
      rec.current.stop();
      return;
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = (rec.current = new MediaRecorder(stream)),
        chunks = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        toggle(false);
        set(await read(new Blob(chunks, { type: r.mimeType })));
      };
      r.start();
      toggle(true);
      setTimeout(() => {
        if (r.state === "recording") r.stop();
      }, 90000);
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      alert("Allow microphone access over HTTPS or upload audio instead.");
    }
  }
  return (
    <div>
      <button className="outline" onClick={start}>
        <Mic />
        {active ? "Stop & save" : "Record voice · 90s max"}
      </button>
      {valid(value) && (
        <div>
          <audio controls src={value} />
          <button onClick={() => set("")}>Remove recording</button>
        </div>
      )}
    </div>
  );
}
function Creator({ initial }) {
  effect(() => {
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  const [draft, set] = state({
      ...blank,
      theme: Number.isInteger(+initial) && themes[+initial] ? +initial : 0,
    }),
    [style, choose] = state(0),
    [overrides, amend] = state({}),
    [omitted, omit] = state([]),
    [step, next] = state(0),
    [preview, show] = state(false),
    [secret, remember] = state(""),
    [busy, wait] = state(false);
  const occasion = occasions.indexOf(draft.occasion);
  const { captions, ...defaults } = message(draft.theme, occasion, style);
  const s = {
    ...defaults,
    ...draft,
    photos: React.useMemo(
      () => draft.photos.map((p, i) => ({ ...p, text: p.text ?? captions[i] })),
      [draft.photos, style, draft.theme, occasion],
    ),
    notes: defaults.notes.map((note, i) => draft.notes[i] ?? note),
  };
  const values = moments(draft.theme, occasion, style);
  for (const key of Object.keys(values)) {
    if (!values[key]) continue;
    values[key] = Array.isArray(values[key])
      ? values[key].map((v, i) => overrides[key]?.[i] ?? v)
      : (overrides[key] ?? values[key]);
    if (!omitted.includes(key) && [values[key]].flat().some((v) => v.trim()))
      s[key] = values[key];
  }
  const editor = (
    <MomentEditor
      values={values}
      omitted={omitted}
      toggle={(key) =>
        omit((old) =>
          old.includes(key) ? old.filter((k) => k !== key) : [...old, key],
        )
      }
      change={(key, index, text) =>
        amend((old) => ({
          ...old,
          [key]: key === "postcard" ? text : { ...old[key], [index]: text },
        }))
      }
    />
  );
  const edited =
    Object.keys(overrides).length > 0 ||
    ["first", "why", "future", "letter", "end"].some((k) => k in draft) ||
    draft.notes.length > 0;
  function restore() {
    if (
      !confirm(
        "Replace your edited messages and notes with the selected version?",
      )
    )
      return;
    const { first, why, future, letter, end, ...rest } = draft;
    amend({});
    set({ ...rest, notes: [] });
  }
  const update = (key, value) => set((old) => ({ ...old, [key]: value }));
  const field = (key, title, large = false, p = {}) => (
    <Field
      key={key}
      title={title}
      value={s[key]}
      onChange={(v) => update(key, v)}
      large={large}
      {...p}
    />
  );
  const toggle = (k) =>
    update(
      "games",
      s.games.includes(k) ? s.games.filter((a) => a !== k) : [...s.games, k],
    );
  const { answer, question, ...story } = s;
  if (secret.trim()) story.letter = s.letter + "\n\nP.S. " + secret.trim();
  if (s.sound !== "My audio") delete story.song;
  const { photos, voice, video, song, ...textFields } = story;
  const mediaSize = React.useMemo(
    () => new Blob([JSON.stringify({ photos, voice, video, song })]).size,
    [photos, voice, video, song],
  );
  const size =
    (mediaSize + new Blob([JSON.stringify(textFields)]).size) / 1048576;
  async function files(e, k) {
    let list = [...e.target.files];
    e.target.value = "";
    if (!list.length) return;
    wait(true);
    try {
      if (k === "photos") {
        if (s.photos.length + list.length > 12)
          throw Error("Choose up to 12 photos.");
        const a = [...draft.photos];
        for (const f of list) a.push(await photo(f));
        update(k, a);
      } else {
        if (list[0].size > 15 * 1048576)
          throw Error("Choose a file under 15 MB.");
        update(k, await read(list[0]));
      }
    } catch (e) {
      alert(e.message);
    } finally {
      wait(false);
    }
  }
  function upload(k, title, type) {
    return (
      <label>
        {title}
        <input
          type="file"
          disabled={busy}
          multiple={k === "photos"}
          accept={type + "/*"}
          onChange={(e) => files(e, k)}
        />
        {k !== "photos" && s[k] && (
          <button onClick={() => update(k, "")}>Remove file ×</button>
        )}
      </label>
    );
  }
  async function advance(quick = false) {
    if (!s.to?.trim() || !s.from?.trim()) return alert("Add both names.");
    if ((quick || step === 2 || step === 4) && !s.letter?.trim())
      return alert("Write your letter first.");
    if ((quick || step === 2 || step === 4) && story.letter.length > 3000)
      return alert(
        "Please shorten the letter or P.S. by " +
          (story.letter.length - 3000) +
          " characters.",
      );
    if (step < 4) {
      next(quick ? 4 : step + 1);
      scrollTo(0, 0);
      return;
    }
    if (!!question?.trim() !== !!answer?.trim())
      return alert("Enter both the question and answer, or leave both empty.");
    wait(true);
    try {
      let { id, owner } = await api("create", {
        story,
        question: question?.trim(),
        answer: answer?.trim(),
      });
      try {
        localStorage.setItem("gift:" + id, JSON.stringify({ owner, to: s.to }));
      } catch {
        alert("Save the management link to see replies later.");
      }
      go("manage/" + id + "/" + owner);
    } catch (e) {
      alert(e.message);
    } finally {
      wait(false);
    }
  }
  if (preview) return <Story s={story} close={() => show(false)} />;
  return (
    <>
      <Header />
      <section className={"panel studio" + (step === 0 ? " composing" : "")}>
        <div className="studioArt">
          <img src={art(s.theme)} alt="" />
          <div>
            <span>{s.occasion}</span>
            <strong>
              {s.from?.trim() || "You"} & {s.to?.trim() || "Your love"}
            </strong>
          </div>
        </div>
        <div className="label">
          {step === 0 ? "Your letter" : "STEP " + (step + 1) + " OF 5"}
        </div>
        <h2>
          {
            [
              "Make it yours",
              "Your memories",
              "Words from the heart",
              "Little surprises",
              "Ready to share?",
            ][step]
          }
        </h2>
        {step !== 0 && <progress value={step + 1} max="5" />}
        {step === 0 && (
          <>
            <div className="pair">
              {field("from", "Your name", false, { maxLength: 40 })}
              {field("to", "Their name", false, { maxLength: 40 })}
            </div>
            <label>
              Occasion
              <select
                value={s.occasion}
                onChange={(e) => update("occasion", e.target.value)}
              >
                {occasions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <div className="versions">
              <h3>What’s on your heart?</h3>
              <p>
                Pick the one that sounds like you. You can change every word.
              </p>
              <div
                className="row center"
                role="group"
                aria-label="Writing style"
              >
                {styles.map((name, i) => (
                  <button
                    key={name}
                    aria-pressed={style === i}
                    className={style === i ? "primary" : "outline"}
                    onClick={() => choose(i)}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <div className="detailPrompt">
                <Field
                  title="P.S. Something only you two know (optional)"
                  placeholder="That night I said I was sleepy… I just wanted you to say ‘stay’."
                  large
                  rows={2}
                  maxLength={220}
                  value={secret}
                  onChange={remember}
                />
              </div>
              {edited && (
                <p>
                  Your edits are kept.{" "}
                  <button onClick={restore}>Restore suggested text</button>
                </p>
              )}
            </div>
            <div className="themePicker">
              <h3>Choose your theme</h3>
              <Themes selected={s.theme} pick={(i) => update("theme", i)} />
            </div>
            <aside className="letterView">
              <div className="letterImage">
                <img src={art(s.theme)} alt="" />
                <span>
                  {themes[s.theme]} · {s.occasion}
                </span>
              </div>
              <div className="sample" aria-live="polite">
                <h3>Dear {s.to?.trim() || "you"},</h3>
                <p>{story.letter}</p>
                <div className="signed">— {s.from?.trim() || "Me"}</div>
                <em>{s.end}</em>
              </div>

              <div className="row center">
                <button className="primary" onClick={() => advance(true)}>
                  Review & share <ArrowRight />
                </button>
                <button className="outline" onClick={() => advance()}>
                  Customize
                </button>
              </div>
              <p>Customize to add photos, music or your own words.</p>
            </aside>
          </>
        )}
        {step === 1 && (
          <>
            {field("date", "When did it begin?", false, {
              type: "date",
              max: new Date().toISOString().slice(0, 10),
            })}
            {field("first", "A moment you remember", true, {
              placeholder: "That evening, when we…",
            })}
            {upload("photos", "Photos · up to 12", "image")}
            {s.photos.map((p, i) => (
              <div className="pair" key={i}>
                <img className="snap" src={p.url} alt="Memory" />
                <div>
                  <Field
                    title="What were you thinking?"
                    value={p.text}
                    onChange={(text) =>
                      update(
                        "photos",
                        draft.photos.map((q, j) =>
                          i === j ? { ...q, text } : q,
                        ),
                      )
                    }
                  />
                  <button
                    onClick={() =>
                      update(
                        "photos",
                        draft.photos.filter((_, j) => j !== i),
                      )
                    }
                  >
                    Remove photo
                  </button>
                </div>
              </div>
            ))}
            {upload("video", "Video memory · up to 15 MB", "video")}
            {s.video && <video controls src={s.video} />}
            <label>
              Soundtrack
              <select
                value={s.sound}
                onChange={(e) => update("sound", e.target.value)}
              >
                {["Soft piano", "Music box", "My audio", "Silent"].map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </label>
            {s.sound === "My audio" && (
              <>
                {upload("song", "Your music", "audio")}
                {s.song && <audio controls src={s.song} />}
              </>
            )}
            <h3>Leave a voice note</h3>
            <Record value={s.voice} set={(v) => update("voice", v)} />
            {upload("voice", "Or upload your recording", "audio")}
          </>
        )}
        {step === 2 && (
          <>
            {field("why", "Things you love about them · one per line", true)}
            {field("future", "A dream for the two of you", true)}
            {field("letter", "Your love letter *", true, {
              placeholder: "Hey Bangaram…",
              rows: 7,
            })}
            <Field
              title="P.S. Something only you two know (optional)"
              large
              rows={2}
              maxLength={220}
              value={secret}
              onChange={remember}
            />
            {field("end", "Last words", false, {
              placeholder: endings[occasions.indexOf(s.occasion)],
            })}
            <details>
              <summary>Open when… letters</summary>
              {letters.map((a, i) => (
                <Field
                  key={a}
                  large
                  title={"Open when " + a}
                  value={s.notes[i]}
                  onChange={(v) => {
                    let n = [...draft.notes];
                    n[i] = v;
                    update("notes", n);
                  }}
                />
              ))}
            </details>
          </>
        )}
        {step === 3 && (
          <>
            {editor}
            <h3>Play together</h3>
            <p>Choose moments to include. Tap again to remove.</p>
            <div className="row">
              {games.map((k) => (
                <button
                  key={k}
                  className={s.games.includes(k) ? "primary" : "outline"}
                  onClick={() => toggle(k)}
                >
                  {s.games.includes(k) && "✓ "}
                  {k}
                </button>
              ))}
            </div>
            <h3>Optional secret question</h3>
            {field("question", "A question only they can answer")}
            {field("answer", "Answer · ignores capitalization")}
          </>
        )}
        {step === 4 && (
          <>
            <h3>
              For {s.to}, from {s.from}
            </h3>
            <p>
              {s.occasion} · {themes[s.theme]} · {s.photos.length} photos
            </p>
            <button
              onClick={() => {
                next(0);
                scrollTo(0, 0);
              }}
            >
              Change version
            </button>
            {editor}
            <button
              className="outline"
              onClick={() => {
                show(true);
                scrollTo(0, 0);
              }}
            >
              <Play /> Preview surprise
            </button>
            <p>
              Creating a link saves your gift on this server. Anyone with the
              link {question ? "and answer " : ""}can view it. Only upload media
              you have permission to share.
            </p>
          </>
        )}
        {step > 0 && (
          <>
            {" "}
            <p>
              {size.toFixed(1)} / 24 MB{" "}
              {size > 24 ? "· Remove some media to continue" : ""}
            </p>
            <div className="row split">
              <button
                disabled={busy}
                onClick={() => {
                  next(step - 1);
                  scrollTo(0, 0);
                }}
              >
                <ChevronLeft />
                Back
              </button>
              <button
                className="primary"
                disabled={
                  busy ||
                  size > 24 ||
                  (step === 1 && s.sound === "My audio" && !s.song)
                }
                onClick={() => advance()}
              >
                {busy
                  ? "Working…"
                  : step === 4
                    ? "Create link & QR"
                    : "Continue"}{" "}
                <ArrowRight />
              </button>
            </div>
          </>
        )}
      </section>
    </>
  );
}
function Share({ id, owner }) {
  return (
    <>
      <Header />
      <Delivery id={id} owner={owner} api={api} go={go} valid={valid} />
    </>
  );
}
function Mine() {
  const keys = Object.keys(localStorage).filter((k) => k.startsWith("gift:"));
  return (
    <>
      <Header />
      <section className="panel">
        <h2>My surprises</h2>
        <p>Gifts created in this browser</p>
        {keys.map((k) => {
          const g = JSON.parse(localStorage.getItem(k));
          return (
            <details key={k}>
              <summary>For {g.to}</summary>
              <a href={"#manage/" + k.slice(5) + "/" + g.owner}>
                View QR and replies →
              </a>
            </details>
          );
        })}
        {!keys.length && (
          <button className="primary" onClick={() => go("create")}>
            Create your first surprise
          </button>
        )}
      </section>
    </>
  );
}
let audio;
function tone(n) {
  if (!window.AudioContext) return;
  audio ??= new AudioContext();
  audio.resume();
  const o = audio.createOscillator(),
    g = audio.createGain();
  o.frequency.value = 261.63 * Math.pow(2, n / 12);
  o.connect(g);
  g.connect(audio.destination);
  g.gain.value = 0.05;
  g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 2);
  o.start();
  o.stop(audio.currentTime + 2);
}
function Clock({ date }) {
  let [now, set] = state(Date.now());
  effect(() => {
    let t = setInterval(() => set(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  let d = Math.max(0, Math.floor((now - new Date(date + "T00:00:00")) / 1000));
  return (
    <div className="timeSince">
      {[
        [Math.floor(d / 86400), "days"],
        [Math.floor(d / 3600) % 24, "hours"],
        [Math.floor(d / 60) % 60, "mins"],
        [d % 60, "secs"],
      ].map(([amount, unit]) => (
        <span key={unit}>
          {String(amount).padStart(2, "0")}
          <small>{unit}</small>
        </span>
      ))}
    </div>
  );
}
function Mirror({ src }) {
  let v = ref(),
    [mode, set] = state(false);
  effect(() => {
    let el = v.current;
    return () => el.srcObject?.getTracks().forEach((t) => t.stop());
  }, []);
  async function open() {
    try {
      let stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      });
      if (!v.current) return stream.getTracks().forEach((t) => t.stop());
      v.current.srcObject = stream;
      set("live");
    } catch {
      set("image");
    }
  }
  return (
    <>
      <p>Want to see my favourite person?</p>
      <video
        ref={v}
        hidden={mode !== "live"}
        muted
        playsInline
        autoPlay
        style={{ transform: "scaleX(-1)" }}
      />
      {mode === "image" && <img className="cover" src={src} alt="Memory" />}
      {mode ? (
        <p>
          There you are. I wish you could see the way I smile when I see you.
        </p>
      ) : (
        <>
          <button className="outline" onClick={open}>
            Open camera · stays on device
          </button>
          <button onClick={() => set("image")}>Show a picture</button>
        </>
      )}
    </>
  );
}
function Mist({ src }) {
  const [blur, set] = state(18),
    [active, toggle] = state(false);
  effect(() => {
    if (!active) return;
    let stream,
      ctx,
      frame,
      ended = false;
    const stop = () => {
      ended = true;
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((t) => t.stop());
      ctx?.close();
    };
    async function listen() {
      try {
        ctx = new AudioContext();
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (ended) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        const analyzer = ctx.createAnalyser();
        ctx.createMediaStreamSource(stream).connect(analyzer);
        const samples = new Uint8Array(512);
        function check() {
          analyzer.getByteTimeDomainData(samples);
          if (samples.some((v) => Math.abs(v - 128) > 22))
            set((v) => Math.max(0, v - 1));
          frame = requestAnimationFrame(check);
        }
        check();
      } catch {
        toggle(false);
        alert("Swipe to reveal instead.");
      }
    }
    listen();
    let timer = setTimeout(() => toggle(false), 12000);
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, [active]);
  effect(() => {
    if (!blur) toggle(false);
  }, [blur]);
  return (
    <>
      <p>
        {blur
          ? "Swipe the mist or blow into your microphone"
          : "There you are ♥"}
      </p>
      <img
        className="cover"
        style={{ touchAction: "none", filter: "blur(" + blur + "px)" }}
        onPointerMove={() => set((v) => Math.max(0, v - 1))}
        onClick={() => set(0)}
        src={src}
        alt="Hidden memory"
      />
      {blur > 0 && (
        <button onClick={() => toggle(!active)}>
          <Mic />
          {active ? "Stop listening" : "Use microphone · stays on device"}
        </button>
      )}
    </>
  );
}
function Game({ name, s, photos }) {
  const [i, set] = state(-1),
    [tiles, swap] = state([4, 6, 2, 8, 1, 3, 7, 0, 5]),
    timer = ref();
  const src = photos[0].url,
    lines = s.why?.split("\n").filter(Boolean) || [],
    bits =
      s === demo && name === "Butterflies"
        ? [
            "You said ‘bus vachindi’ and I heard ‘we have to say goodbye.’",
            "I still remember how cold your fingers were when you took my hand.",
            "For the whole ride home, I kept the wet window seat. I wanted to watch the rain.",
          ]
        : lines.length
          ? lines
          : [s.first, s.future, s.letter].filter(Boolean);
  effect(() => {
    if (name === "Little movie")
      timer.current = setInterval(
        () => set((k) => (k + 1) % photos.length),
        3500,
      );
    return () => clearInterval(timer.current);
  }, []);
  if (name === "Magic mirror") return <Mirror src={src} />;
  if (name === "Heartbeat") return <Pulse photo={src} />;
  if (name === "Photo puzzle") {
    let solved = tiles.every((x, j) => x === j);
    return (
      <>
        <p>
          {solved ? "You complete my picture ♥" : "Tap two tiles to swap them"}
        </p>
        <div className="puzzle">
          {tiles.map((x, j) => (
            <button
              aria-label={"Piece " + (x + 1)}
              key={j}
              style={{
                backgroundImage: 'url("' + src + '")',
                backgroundPosition:
                  (x % 3) * 50 + "% " + Math.floor(x / 3) * 50 + "%",
                opacity: i === j ? 0.4 : 1,
              }}
              onClick={() => {
                if (i < 0) return set(j);
                let a = [...tiles];
                a[i] = x;
                a[j] = tiles[i];
                swap(a);
                set(-1);
              }}
            />
          ))}
        </div>
      </>
    );
  }
  if (name === "Bouquet") return <Bouquet to={s.to} from={s.from} />;
  if (name === "Wipe the mist") return <Mist src={src} />;
  if (name === "Little movie")
    return (
      <>
        <img className="cover" key={i} src={photos[Math.max(0, i)].url} />
        <p>{photos[Math.max(0, i)].text}</p>
      </>
    );
  let piano = name === "Piano";
  return (
    <>
      <p>{piano ? "Play our melody" : "Tap each one to reveal a message"}</p>
      {(piano ? [0, 2, 4, 5, 7, 9, 11, 12] : bits).map((v, j) => (
        <button
          className={piano ? "key" : "float"}
          aria-label={piano ? undefined : name + " " + (j + 1)}
          aria-pressed={piano ? undefined : i === j}
          key={j}
          style={{ animationDelay: -j * 0.4 + "s" }}
          onClick={() => {
            set(j);
            if (piano) tone(v);
          }}
        >
          {piano ? (
            "CDEFGABC"[j]
          ) : name === "Candles" ? (
            i === j ? (
              "🔥"
            ) : (
              "🕯️"
            )
          ) : name === "Star wishes" ? (
            "⭐"
          ) : (
            <Butterfly index={j} />
          )}
        </button>
      ))}
      {i >= 0 && (
        <>
          {piano && (
            <img className="cover" src={photos[i % photos.length].url} />
          )}
          <p key={i} className="caption" aria-live="polite">
            {bits[i % bits.length]}
          </p>
        </>
      )}
    </>
  );
}
function Reply({ id, answer, date, clearDate, response }) {
  const { note, set, voice, record, done, say } = response;
  const [sending, wait] = state(false);
  const [expanded, expand] = state(!!date || !!note || !!voice);
  const prefix = date ? "My pick ♥ " + date + "\n\n" : "";
  const full = (prefix + note).trim();
  async function send() {
    try {
      wait(true);
      let r = await api(id + "/reply", {
        answer,
        reply: { note: full || "A voice note", voice },
      });
      say(r.saved ? "Sent with love ♥" : "A reply was already sent.");
    } catch (e) {
      alert(e.message);
    } finally {
      wait(false);
    }
  }
  return done ? (
    <p>{done}</p>
  ) : (
    <details open={expanded} onToggle={(e) => expand(e.currentTarget.open)}>
      <summary>Send something back</summary>
      {date && (
        <div className="pickedDate">
          <strong>My pick ♥</strong> {date}
          <button onClick={clearDate}>Remove pick</button>
        </div>
      )}
      <button
        onClick={() =>
          set((v) => (v.trim() ? v + " 🫂" : "Sending you the biggest hug 🫂"))
        }
      >
        Add a hug
      </button>
      <Field title="Your reply" value={note} onChange={set} large />
      <Record value={voice} set={record} />
      <button
        className="primary"
        disabled={sending || full.length > 3000 || (!full && !voice)}
        onClick={send}
      >
        {full.length > 3000
          ? "Shorten by " + (full.length - 3000) + " characters"
          : sending
            ? "Sending…"
            : "Send one reply"}
      </button>
    </details>
  );
}
function Story({ s, close, id, answer, startAt }) {
  const [choice, choose] = state(null),
    [note, setNote] = state(""),
    [voice, record] = state(""),
    [done, say] = state("");
  const [n, jump] = state(0),
    [music, mute] = state(false),
    [reveal, set] = state(false),
    [opening, unfold] = state(false);
  const track = ref(),
    timer = ref(),
    chapters = ref(),
    heading = ref(),
    manual = ref(false);
  const sample = s === demo;
  const trackUrl =
    s.sound === "My audio"
      ? valid(s.song)
      : s.sound === "Soft piano"
        ? "/five-minutes.mp3"
        : undefined;
  function play(on) {
    if (!trackUrl) {
      mute(on);
      return;
    }
    const el = track.current;
    if (!on) {
      el.pause();
      mute(false);
      return;
    }
    el.volume = 0.64;
    el.play()
      .then(() => mute(!el.paused))
      .catch(() => mute(false));
  }
  effect(() => () => clearTimeout(timer.current), []);
  effect(() => {
    if (!music || s.sound !== "Music box") return;
    let i = 0;
    const next = () =>
      tone(
        [12, 19, 24, 28, 26, 19, 16, 19, 17, 24, 28, 31, 28, 24, 19, 14][
          i++ % 16
        ],
      );
    next();
    const t = setInterval(next, 610);
    return () => clearInterval(t);
  }, [music]);
  const base = sample ? "/monsoon.webp" : art(s.theme);
  const photos = s.photos.length ? s.photos : [{ url: base }];
  const game = (g) => <Game name={g} photos={photos} s={s} />;
  const stageNames = {
    Heartbeat: "Hold my heart",
    Bouquet: "Flowers for you",
    Butterflies: "A little flutter",
    "Star wishes": "A sky full of you",
    Candles: "A wish for each light",
    Piano: "A song between us",
  };
  const fresh = s.occasion === "A fresh start";
  const pages = [
    [
      "opening",
      "For " + s.to,
      <>
        <Seal open={open} started={opening} />
        <p className="fromScript">With love, {s.from}</p>
      </>,
    ],
    s.games.includes("Heartbeat") && [
      "pulse",
      "Hold my heart",
      game("Heartbeat"),
    ],
    (s.first || s.date) && [
      "memory",
      sample ? "That evening in the rain" : "A moment I keep coming back to",
      <>
        {s.date && <Clock date={s.date} />}
        <p className="quote">{s.first}</p>
      </>,
    ],
    ...s.photos.map((p, index) => [
      "print",
      sample ? "Under one umbrella" : "Through my eyes",
      <>
        <button
          className="printPhoto"
          disabled={!p.text}
          onClick={() => set(!reveal)}
          aria-label={reveal ? "Hide memory" : "Reveal memory"}
        >
          <img src={p.url} alt={"Our memory " + (index + 1)} />
          <Heart fill="currentColor" />
        </button>
        {p.text &&
          (reveal ? (
            <p className="caption">{p.text}</p>
          ) : (
            <button className="glassBtn" onClick={() => set(true)}>
              <Mail />
              What I was thinking
            </button>
          ))}
      </>,
    ]),
    valid(s.video, "video") && [
      "film",
      "Our little film",
      <video controls playsInline src={s.video} onPlay={() => play(false)} />,
    ],
    valid(s.voice) && [
      "voice",
      "Close your eyes",
      <>
        <p>I wanted you to hear this in my voice.</p>
        <audio controls src={s.voice} onPlay={() => play(false)} />
      </>,
    ],
    s.meanings?.some((m) => m.trim()) && [
      "meanings",
      "What I really mean",
      <Meanings s={s} />,
    ],
    s.why && [
      "reasons",
      fresh ? "What I appreciate about you" : "Why I love you",
      <div className="reasons">
        {s.why
          .split("\n")
          .filter((v) => v.trim())
          .map((v, i) => (
            <p key={i} style={{ animationDelay: Math.min(i * 0.2, 1) + "s" }}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {v}
            </p>
          ))}
      </div>,
    ],
    ...s.games
      .filter((g) => g !== "Heartbeat")
      .map((g) => [
        g === "Bouquet" ? "flowers" : "game",
        stageNames[g] || g,
        game(g),
      ]),
    s.future && [
      "future",
      sample ? "One rainy Sunday" : "A little dream of mine",
      <p className="quote">{s.future}</p>,
    ],
    s.postcard?.trim() && [
      "postcard",
      "A postcard from someday",
      <Someday s={s} art={sample ? "/rain-story1.webp" : base} />,
    ],
    s.notes.some(Boolean) && [
      "notes",
      "Open when…",
      <div className="noteShelf">
        {s.notes.map(
          (v, i) =>
            v && (
              <details key={i}>
                <summary>
                  <Mail />
                  {letters[i]}
                  <ChevronLeft />
                </summary>
                <p>{v}</p>
              </details>
            ),
        )}
      </div>,
    ],
    [
      "letter",
      "Dear " + s.to + ",",
      <>
        <div className="words">{s.letter}</div>
        <div className="signed">— {s.from}</div>
        <SaveLetter s={s} art={base} />
      </>,
    ],
    s.dates?.some((d) => d.trim()) && [
      "dates",
      "A little more time",
      <Dates
        s={s}
        choice={choice}
        choose={choose}
        art={base}
        preview={!id}
        sent={done}
      />,
    ],
    [
      "finale",
      s.end || endings[occasions.indexOf(s.occasion)],
      <>
        <p className="fromScript">
          {s.from} <Heart fill="currentColor" /> {s.to}
        </p>
        {id && (
          <Reply
            id={id}
            answer={answer}
            date={s.dates?.[choice]}
            clearDate={() => choose(null)}
            response={{ note, set: setNote, voice, record, done, say }}
          />
        )}
        {sample && (
          <button className="primary" onClick={() => go("create/7")}>
            Create your own <ArrowRight />
          </button>
        )}
      </>,
    ],
  ].filter(Boolean);
  effect(() => {
    if (sample && startAt) {
      const target = pages.findIndex(([key]) => key === startAt);
      if (target > 0) jump(target);
    }
  }, [startAt]);
  const [scene, title, content] = pages[n],
    last = n === pages.length - 1;
  const scenery =
    scene === "future" && s.theme === 7
      ? "/rain-story1.webp"
      : scene === "memory" && s.theme === 7 && !sample
        ? "/rain.webp"
        : base;
  const rain = (sample || s.theme === 7) && scene !== "future";
  function move(k) {
    if (opening) return;
    if (k === 0) play(false);
    if (k === pages.length - 1 && !fresh)
      confetti({
        particleCount: 90,
        spread: 150,
        startVelocity: 42,
        origin: { y: 0.58 },
        ticks: 230,
        gravity: 0.55,
        disableForReducedMotion: true,
        colors: ["#ffd198", "#ffb5bc", "#fff7ec", "#fa788f"],
      });
    set(false);
    jump(k);
  }
  function open() {
    if (opening) return;
    if (!manual.current && s.sound !== "Silent") play(true);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return move(1);
    unfold(true);
    timer.current = setTimeout(() => {
      unfold(false);
      jump(1);
    }, 850);
  }
  effect(() => {
    scrollTo(0, 0);
    if (n) heading.current?.focus({ preventScroll: true });
  }, [n]);
  return (
    <main
      className={"experience scene-" + scene + (sample ? " demoScene" : "")}
    >
      <img className="vista" src={scenery} key={scenery} alt="" />
      {rain ? <div className="drizzle" aria-hidden="true" /> : <Lights />}
      <audio ref={track} loop preload="none" src={trackUrl} />
      <div className="screenTop">
        {close ? (
          <button onClick={close}>
            <X /> Exit preview
          </button>
        ) : (
          <span className="miniLogo">
            <img src="/heart.svg" alt="" />
            NeeKosam
          </span>
        )}
        {n > 0 && (
          <button
            className="counter"
            aria-label="Browse chapters"
            onClick={() => chapters.current.showModal()}
          >
            <Menu /> {n + 1} / {pages.length}
          </button>
        )}
        {s.sound !== "Silent" ? (
          <button
            aria-label="Toggle music"
            aria-pressed={music}
            onClick={() => {
              manual.current = true;
              play(!music);
            }}
          >
            {music ? <Music /> : <VolumeX />}
            <span>{music ? "Sound on" : "Sound off"}</span>
          </button>
        ) : (
          <span />
        )}
      </div>
      <div className="stage">
        <div key={n} className="frame">
          <div className="kicker">
            <b />{" "}
            {!n
              ? sample
                ? "A Hyderabad love story"
                : s.occasion
              : last
                ? "With love"
                : scene === "letter"
                  ? "Nee Kosam"
                  : s.date && scene === "memory"
                    ? (sample ? "Hyderabad · " : "Since ") +
                      new Date(s.date + "T00:00:00").toLocaleDateString(
                        "en-GB",
                        { year: "numeric", month: "short", day: "numeric" },
                      )
                    : "Chapter " + String(n).padStart(2, "0")}{" "}
            <b />
          </div>
          <h2 tabIndex="-1" ref={heading}>
            {title}
          </h2>
          {content}
        </div>
        <div className="transport">
          {n > 0 && !last && (
            <button
              aria-label="Previous"
              className="prev"
              onClick={() => move(n - 1)}
            >
              <ChevronLeft />
            </button>
          )}
          <button
            className={last ? "glassBtn" : "primary"}
            disabled={opening}
            onClick={() => (n ? move(last ? 0 : n + 1) : open())}
          >
            {last ? (
              <>
                <RotateCcw />
                Replay
              </>
            ) : (
              <>
                {n ? "Next" : "Open my surprise"}
                <ArrowRight />
              </>
            )}
          </button>
          {last && (
            <FilmStudio
              s={s}
              demo={sample}
              art={base}
              quiet={() => play(false)}
            />
          )}
          {last && (
            <button
              className="glassBtn"
              onClick={() =>
                move(pages.findIndex(([name]) => name === "letter"))
              }
            >
              <Mail />
              Read again
            </button>
          )}
        </div>
        {!n && s.sound !== "Silent" && (
          <small>
            <Headphones /> Best with headphones
          </small>
        )}
      </div>
      {n > 0 && (
        <div className="spine">
          {pages.map((_, i) => (
            <span key={i} className={i <= n ? "lit" : ""} />
          ))}
        </div>
      )}
      <dialog ref={chapters} className="chapterList">
        <button
          className="dismiss"
          aria-label="Close chapters"
          onClick={() => chapters.current.close()}
        >
          <X />
        </button>
        <h3>Our story</h3>
        {pages.map(([key, label], i) => (
          <button
            key={i}
            aria-current={n === i ? "step" : undefined}
            onClick={() => {
              chapters.current.close();
              move(i);
            }}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            {key === "finale" ? "One last thing" : label}
          </button>
        ))}
      </dialog>
    </main>
  );
}
function GiftPage({ id }) {
  const [s, set] = state(),
    [q, ask] = state(""),
    [a, answer] = state(""),
    [err, error] = state("");
  async function open() {
    try {
      let r = await api(id + "/open", { answer: a });
      if (r.question) {
        ask(r.question);
        if (q) error("Try another answer.");
      } else {
        if (!Array.isArray(r.story.photos)) throw Error("Invalid gift");
        set(r.story);
      }
    } catch (e) {
      error(e.message);
    }
  }
  effect(() => {
    open();
  }, []);
  return s ? (
    <Story s={s} id={id} answer={a} />
  ) : (
    <main className="secretPage">
      <section className="unlock">
        <Brand />
        <div className="label">{q ? "A little secret" : "Just for you"}</div>
        <h3>{q || err || "Opening…"}</h3>
        {q && (
          <>
            <Field
              title="Secret answer"
              value={a}
              onChange={answer}
              onKeyDown={(e) => {
                if (e.key === "Enter") open();
              }}
            />
            <p role="alert">{err}</p>
            <button className="primary" onClick={open}>
              Unlock
            </button>
          </>
        )}
      </section>
    </main>
  );
}
function App() {
  const [hash, set] = state(location.hash);
  effect(() => {
    window.onhashchange = () => set(location.hash);
  }, []);
  const [route, id, owner] = hash.slice(1).split("/");
  effect(() => {
    let el = document.getElementById(route);
    if (el) el.scrollIntoView();
    else scrollTo(0, 0);
  }, [hash]);
  return (
    <React.Fragment key={hash}>
      {route === "create" ? (
        <Creator initial={id} />
      ) : route === "manage" ? (
        <Share id={id} owner={owner} />
      ) : route === "mine" ? (
        <Mine />
      ) : route === "gift" ? (
        <GiftPage id={id} />
      ) : route === "demo" ? (
        <Story s={demo} startAt={id} close={() => go(id ? "inside" : "home")} />
      ) : (
        <Home />
      )}
    </React.Fragment>
  );
}
createRoot(document.getElementById("root")).render(<App />);
