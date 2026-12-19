import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import CatchLove from "@/components/CatchLove";

const feelingsNotes = [
  {
    date: "20.12",
    tag: "the beginning",
    title: "When I knew you were staying",
    paragraphs: [
      "When you first came into my life, I honestly thought you would be here for just a little while, like the people who came before you and eventually left. Then a real connection grew between us, and I knew you did not come to leave, you came to stay with me for good. Slowly, I started falling for you, getting more attached to the way you talk and all your little habits.",
      "After you came into my life, so much about me changed. Even our routines changed. We text each other at the proper time, and I finish all my work quickly so nothing comes in the way when it is our time to talk. You taught me how to value time and be punctual, something I never really had before you.",
    ],
  },
  {
    date: "always",
    tag: "the little things",
    title: "All the effort you put in",
    paragraphs: [
      "You put so much effort into the smallest things for me. You do your hair and show up in new looks just for me. Some days you look like a busy house helper doing chores, and other days you look like a fashion model. Sometimes you tie your hair up, sometimes you make a braid, sometimes you dress up for me, and sometimes you just come as you are. And whenever I am tired, you pamper me so much, honestly you feel like my second mom.",
      "I even love it when you get mad. When you get upset, I pretend to pout too, just so you will come and cheer me up. Just like you want me to comfort you when you are upset, I want you to comfort me too, even if I am not really mad and just acting. Even in your anger, I can clearly see how much you love me.",
    ],
  },
  {
    date: "every day",
    tag: "the quiet",
    title: "Even when we have nothing to say",
    paragraphs: [
      "When neither of us has anything to say, we just look at each other and wonder how we even found each other so suddenly. It honestly feels like Allah made us for each other. Then we start throwing cheesy lines at each other and end up laughing, or I crack my silly jokes to make you laugh, and somehow one thing leads to another and we are talking again.",
      "And whenever we truly run out of things to talk about on video call, we just keep it sweet and spend a little romantic time together right there on the call.",
    ],
  },
  {
    date: "forever",
    tag: "the promise",
    title: "What I promise you",
    paragraphs: [
      "Whenever your mood is off or you feel low, I want you to remember one thing. No matter what time it is or whether things are going in our favor or not, I still love you every hour, every minute, and every second, and I always will. Whenever you feel down, just think about all the beautiful moments we have spent together.",
      "I promise I will never leave you alone to face this world. You deserve so much love, and I want to give you everything you have ever dreamed of and fulfill every good wish in your heart. I will love you so much that you never get tired of receiving it, and I will convince my parents for us very soon.",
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

export default function Feelings() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      rootRef.current?.querySelectorAll<HTMLElement>(".note-entry").forEach((note) => {
        gsap.from(note, { y: 24, opacity: 0, duration: 0.8, ease: "power2.out", clearProps: "transform", scrollTrigger: { trigger: note, start: "top 82%", once: true } });
        const rule = note.querySelector(".note-rule");
        if (rule) gsap.from(rule, { scaleX: 0, transformOrigin: "left center", duration: 0.8, ease: "power2.out", clearProps: "transform", scrollTrigger: { trigger: note, start: "top 82%", once: true } });
      });
      gsap.from(".catch-section .section-tag, .catch-section .section-heading, .catch-section .catch-box", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".catch-box", start: "top 82%", once: true },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className="site-shell">
      <Navbar />

      <section className="feelings-hero">
        <div className="feelings-hero-media" aria-hidden="true">
          <img src="/feelings-hero.jpeg" alt="" />
        </div>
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
              <span className="note-rule" aria-hidden="true" />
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

      <CatchLove />

      <footer><span>everything I feel</span><Heart size={13} fill="currentColor" /><span>for fasiha, always</span></footer>
    </main>
  );
}
