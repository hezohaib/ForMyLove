import { useEffect, useState } from "react";
import { Heart, X } from "lucide-react";
import Navbar from "@/components/Navbar";

const feelingsNotes = [
  {
    date: "20.12",
    tag: "the beginning",
    title: "The day everything got softer",
    paragraphs: [
      "I did not know it then, but the day you walked in, something in my life quietly rearranged itself.",
      "You made ordinary things feel warm. A message, a laugh, a small hello — all of it started to matter.",
    ],
  },
  {
    date: "always",
    tag: "the little things",
    title: "What I notice about you",
    paragraphs: [
      "The way you care when you think no one is looking. The way your eyes change when you talk about something you love.",
      "You are gentle in a world that rarely is. That is the rarest thing I know.",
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
      "On the days you feel small, I hope you remember how much light you carry.",
      "You are loved — not for what you do, but for exactly who you are.",
    ],
  },
];

const screenshots = [
  { src: "/ss1.png", caption: "One of the first conversations I kept." },
  { src: "/ss2.png", caption: "A little moment that still makes me smile." },
  { src: "/ss3.png", caption: "Proof that ordinary days can feel like magic." },
];

export default function Feelings() {
  const [lightbox, setLightbox] = useState<number | null>(null);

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
          <p className="hero-lede">All the little things my heart keeps saying when words fall short.</p>
        </div>
      </section>

      <section className="notes-section">
        <div className="section-tag">01 <span>from my heart, in ink</span></div>
        <div className="section-heading">
          <h2>Notes I never<br /><em>say out loud.</em></h2>
        </div>
        <div className="notes-grid">
          {feelingsNotes.map((note) => (
            <article className="note-card" key={note.title}>
              <div className="note-meta"><span>{note.date}</span><span>{note.tag}</span></div>
              <h3>{note.title}</h3>
              {note.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </article>
          ))}
          <p className="notes-signature">Signed with all my love,<br /><span>Zohaib</span> <Heart size={14} fill="currentColor" /></p>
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
