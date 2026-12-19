import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, X } from "lucide-react";
import Navbar from "@/components/Navbar";

const feelingsNotes = [
  {
    date: "20.12",
    tag: "the beginning",
    title: "The day everything felt softer",
    paragraphs: [
      "I did not know it then, but the day you walked in, something in my life changed.",
      "You made normal things feel warm. A message, a laugh, a small hello, all of it started to matter.",
    ],
  },
  {
    date: "always",
    tag: "the little things",
    title: "What I notice about you",
    paragraphs: [
      "The way you care when you think no one is looking. The way your eyes change when you talk about something you love.",
      "You are gentle in a world that rarely is. I do not know many people like that.",
    ],
  },
  {
    date: "every day",
    tag: "the quiet",
    title: "Even the silence feels like home",
    paragraphs: [
      "Some people need noise to feel close. With you, even a quiet moment feels full.",
      "I could sit beside you doing nothing at all and still call it a good day.",
    ],
  },
  {
    date: "forever",
    tag: "the promise",
    title: "What I want you to remember",
    paragraphs: [
      "On the days you feel small, I hope you remember how much good you bring.",
      "You are loved, not for what you do, but for who you are.",
    ],
  },
];

const reasons = [
  { number: "01", title: "You are always real with me", description: "You are so simple and honest with me. You never hide anything and you trust me enough to share every little and big thing in your life." },
  { number: "02", title: "You take care of me like a kid", description: "The way you look after me and worry about my smallest things makes me feel so safe and loved." },
  { number: "03", title: "Your love is completely selfless", description: "You love me without any condition or reason, just pure care from the heart." },
  { number: "04", title: "You brought back the old Zohaib", description: "I used to never care about getting ready, getting a haircut, or fixing my beard. Now I dress up just for you and get my beard trimmed every 10 to 15 days so I stay fresh, because I know you love my fresh Italian beard style." },
];

const openWhen = [
  { prompt: "Open when you miss me", note: "Close your eyes for a second. You are closer to me than you think. Text me anyway, I am probably already thinking about you." },
  { prompt: "Open when you're having a rough day", note: "You do not have to carry everything alone. Take a breath, slow down, and let me be your safe place tonight." },
  { prompt: "Open when you can't sleep", note: "Count the small good things from today, or just listen to Snowman on low volume and remember how much you are loved." },
  { prompt: "Open when you forget how special you are", note: "Look at how easily you make normal moments feel warm. You are my favorite person, on every kind of day." },
];

const screenshots = [
  { src: "/ss1.png", caption: "One of the first conversations I kept." },
  { src: "/ss2.png", caption: "A little moment that still makes me smile." },
  { src: "/ss3.png", caption: "Proof that normal days can feel special." },
];

export default function Feelings() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <main className="site-shell">
      <Navbar />

      <section className="feelings-hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> unfiltered thoughts</p>
          <h1>Everything I feel<br /><em>for you.</em></h1>
          <p className="hero-lede">All the little things I feel but cannot say.</p>
        </div>
      </section>

      <section className="notes-section">
        <div className="section-tag">01 <span>from my heart, in ink</span></div>
        <div className="section-heading">
          <h2>Notes I never<br /><em>say out loud.</em></h2>
        </div>
        <div className="notes-list">
          {feelingsNotes.map((note, i) => (
            <article className="note-entry" key={note.title}>
              <div className="note-meta"><span>Note {String(i + 1).padStart(2, "0")}</span><span>{note.tag}</span></div>
              <div className="note-body">
                <h3>{note.title}</h3>
                {note.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
            </article>
          ))}
          <p className="notes-signature">Zohaib</p>
        </div>
      </section>

      <section className="reasons-section">
        <span className="reasons-glow reasons-glow-one" aria-hidden="true" />
        <span className="reasons-glow reasons-glow-two" aria-hidden="true" />
        <div className="reasons-inner">
          <div className="reasons-header">
            <p className="reasons-eyebrow">Reasons I love you</p>
            <h2>The little things that <em>made me stay.</em></h2>
          </div>
          <div className="reasons-list">
            {reasons.map((reason, i) => (
              <motion.article className="reason-item" key={reason.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease: "easeOut" }}>
                <span className="reason-num">{reason.number}</span>
                <div className="reason-copy">
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="open-when-section">
        <div className="section-tag">03 <span>keep for later</span></div>
        <div className="section-heading">
          <h2>Open <em>when.</em></h2>
        </div>
        <div className="open-when-list">
          {openWhen.map((item, i) => {
            const open = openIndex === i;
            return (
              <div className="open-when-row" key={item.prompt}>
                <button type="button" className="open-when-trigger" onClick={() => setOpenIndex(open ? null : i)} aria-expanded={open}>
                  <span className="open-when-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="open-when-prompt">{item.prompt}</span>
                  <span className={`open-when-plus${open ? " is-open" : ""}`} aria-hidden="true">+</span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div className="open-when-panel" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                      <p>{item.note}</p>
                      <span className="open-when-sign">Zohaib</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      <section className="snapshots-section">
        <div className="section-tag">02 <span>proof of us</span></div>
        <div className="section-heading">
          <h2>Little <em>snapshots.</em></h2>
        </div>
        <div className="snapshots-grid">
          {screenshots.map((shot, i) => (
            <figure className="snapshot-card" key={shot.src}>
              <button type="button" className="snapshot-frame" onClick={() => setLightbox(i)} aria-label={`Enlarge ${shot.caption}`}>
                <img src={shot.src} alt={shot.caption} loading="lazy" />
              </button>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer><span>everything I feel</span><Heart size={13} fill="currentColor" /><span>for fasiha, always</span></footer>

      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <button type="button" className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close"><X size={20} /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={screenshots[lightbox].src} alt={screenshots[lightbox].caption} />
            <figcaption>{screenshots[lightbox].caption}</figcaption>
          </figure>
        </div>
      )}
    </main>
  );
}
