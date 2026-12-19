import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { ArrowDown, ArrowRight, Cake, Check, Gift, Heart, Mail, Sparkles, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar, { scrollToSection } from "@/components/Navbar";

const memories = [
  { num: "01", title: "That Smile", tag: "Always my favorite view", image: "/mem1.jpeg" },
  { num: "02", title: "Pure Glow", tag: "Effortlessly unforgettable", image: "/mem2.jpeg" },
  { num: "03", title: "Those Eyes", tag: "Where my heart stays", image: "/mem3.jpeg" },
];

const BIRTHDAY = new Date("2026-12-20T00:00:00").getTime();
const letterHearts = [
  { left: "5%", size: 16, color: "#6b152a", opacity: 0.45, duration: 13, delay: -2 },
  { left: "13%", size: 12, color: "#6b152a", opacity: 0.6, duration: 10, delay: -7 },
  { left: "21%", size: 20, color: "#4e0f1f", opacity: 0.4, duration: 15, delay: -4 },
  { left: "30%", size: 14, color: "#7f243b", opacity: 0.55, duration: 11, delay: -9 },
  { left: "38%", size: 22, color: "#6b152a", opacity: 0.35, duration: 16, delay: -1 },
  { left: "47%", size: 13, color: "#6b152a", opacity: 0.65, duration: 9, delay: -5 },
  { left: "55%", size: 18, color: "#4e0f1f", opacity: 0.45, duration: 14, delay: -11 },
  { left: "63%", size: 12, color: "#7f243b", opacity: 0.6, duration: 12, delay: -3 },
  { left: "71%", size: 21, color: "#6b152a", opacity: 0.38, duration: 16, delay: -8 },
  { left: "79%", size: 15, color: "#6b152a", opacity: 0.55, duration: 10, delay: -6 },
  { left: "86%", size: 19, color: "#4e0f1f", opacity: 0.42, duration: 13, delay: -12 },
  { left: "92%", size: 13, color: "#7f243b", opacity: 0.6, duration: 11, delay: -2 },
  { left: "97%", size: 17, color: "#6b152a", opacity: 0.4, duration: 15, delay: -10 },
];
const CONFETTI_COLORS = ["#6b152a", "#4e0f1f", "#f3ede6", "#fbf8f4", "#7f243b"];
const SONG_BULBS = [[55, 66], [110, 80], [165, 83], [220, 76], [275, 66], [330, 55], [385, 43], [440, 37], [495, 42], [545, 54]];
const SONG_SNOW = Array.from({ length: 22 }, (_, i) => ({ cx: (i * 83 + 17) % 580, r: 1.6 + (i % 4) * 0.8, drift: 10 + (i % 5) * 6, dur: 10 + (i % 6) * 1.8, delay: -((i * 2.7) % 14), op: 0.35 + (i % 4) * 0.15 }));
const SP_DOTS = [
  { x: "6%", y: "16%", s: 3, o: 0.4, d: 3.8, delay: -0.5 }, { x: "12%", y: "34%", s: 2, o: 0.3, d: 5.2, delay: -1.8 },
  { x: "18%", y: "62%", s: 4, o: 0.35, d: 4.6, delay: -2.6 }, { x: "8%", y: "80%", s: 2.5, o: 0.25, d: 6, delay: -3.4 },
  { x: "23%", y: "22%", s: 2, o: 0.32, d: 4.4, delay: -3.9 }, { x: "15%", y: "48%", s: 3.5, o: 0.28, d: 5.6, delay: -4.5 },
  { x: "82%", y: "14%", s: 2.5, o: 0.35, d: 4.9, delay: -1.2 }, { x: "90%", y: "30%", s: 3, o: 0.42, d: 3.6, delay: -2.9 },
  { x: "77%", y: "52%", s: 2, o: 0.3, d: 5.4, delay: -0.8 }, { x: "86%", y: "72%", s: 4, o: 0.3, d: 4.2, delay: -3.1 },
  { x: "94%", y: "46%", s: 2.5, o: 0.26, d: 6.2, delay: -4.8 }, { x: "21%", y: "86%", s: 2, o: 0.28, d: 5, delay: -2.2 },
  { x: "79%", y: "88%", s: 3, o: 0.32, d: 4.7, delay: -5.1 }, { x: "10%", y: "58%", s: 2, o: 0.22, d: 5.8, delay: -1.5 },
];
const SP_STARS = [
  { x: "9%", y: "40%", s: 14, o: 0.4, d: 4.8, delay: -1.1 }, { x: "26%", y: "70%", s: 10, o: 0.32, d: 5.5, delay: -2.7 },
  { x: "88%", y: "58%", s: 15, o: 0.38, d: 5.1, delay: -0.6 }, { x: "74%", y: "26%", s: 11, o: 0.34, d: 4.4, delay: -3.3 },
];
const SP_DUST = [
  { x: "5%", s: 4, o: 0.3, d: 16, delay: -2, heart: false }, { x: "13%", s: 9, o: 0.22, d: 20, delay: -9, heart: true },
  { x: "89%", s: 4.5, o: 0.28, d: 18, delay: -5, heart: false }, { x: "82%", s: 8, o: 0.2, d: 22, delay: -14, heart: true },
  { x: "94%", s: 3.5, o: 0.26, d: 15, delay: -8, heart: false },
];

function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [round, setRound] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, "#4e0f1f");
    grad.addColorStop(0.35, "#6b152a");
    grad.addColorStop(0.55, "#7f243b");
    grad.addColorStop(0.7, "#6b152a");
    grad.addColorStop(1, "#4e0f1f");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.arc((i * 97) % rect.width, (i * 53) % rect.height, (i % 3) * 0.6 + 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#fbf8f4";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "italic 22px 'Libre Baskerville', Georgia, serif";
    ctx.fillText("Scratch to reveal", rect.width / 2, rect.height / 2 - 10);
    ctx.fillStyle = "rgba(251,248,244,0.75)";
    ctx.font = "12px 'DM Sans', sans-serif";
    ctx.fillText("use your finger or mouse", rect.width / 2, rect.height / 2 + 18);
  }, [round]);

  const scratch = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 52;
    ctx.lineCap = "round";
    ctx.beginPath();
    if (last.current) {
      ctx.moveTo(last.current.x, last.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    last.current = { x, y };
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 16) {
      total++;
      if (data[i] < 128) clear++;
    }
    if (total && clear / total >= 0.45) setRevealed(true);
  };

  return (
    <section className="scratch-section">
      <div className="scratch-outer">
        <div className="scratch-head">
          <h2>A tiny secret</h2>
          <span className="scratch-badge"><Sparkles size={13} /> scratch me</span>
        </div>
        <div className="scratch-area">
          <motion.div className="scratch-message" animate={{ scale: revealed ? 1 : 0.92, opacity: revealed ? 1 : 0 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
            <p>One little promise. No matter where life takes us, you will always have my hand, my laugh, and my whole heart.</p>
            <span className="scratch-sign">Zohaib</span>
          </motion.div>
          <canvas
            ref={canvasRef}
            className={`scratch-canvas${revealed ? " is-revealed" : ""}`}
            onPointerDown={(e) => { drawing.current = true; last.current = null; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }}
            onPointerMove={(e) => drawing.current && scratch(e)}
            onPointerUp={() => { drawing.current = false; last.current = null; }}
            onPointerCancel={() => { drawing.current = false; last.current = null; }}
          />
          {revealed && (
            <div className="scratch-sparks" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => <span key={i} style={{ "--x": `${((i * 47) % 220) - 110}px`, "--y": `${-20 - ((i * 31) % 80)}px`, "--d": `${(i % 4) * 0.05}s`, background: CONFETTI_COLORS[i % CONFETTI_COLORS.length] } as CSSProperties} />)}
            </div>
          )}
        </div>
        <p className="scratch-helper">Scratch it gently to unwrap your little surprise.{revealed && <> <button className="scratch-again" onClick={() => { setRevealed(false); setRound((r) => r + 1); }}>Scratch again</button></>}</p>
      </div>
    </section>
  );
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [wished, setWished] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const fieldControls = useAnimationControls();
  const rootRef = useRef<HTMLElement>(null);

  const unlockLetter = (e: FormEvent) => {
    e.preventDefault();
    if (password.trim().toLowerCase() === "fasihazohaib") {
      setError("");
      setPassword("");
      setIsPasswordOpen(false);
      setIsLetterOpen(true);
    } else {
      setError("Hmm, try again, you know this one.");
      fieldControls.start({ x: [0, -6, 6, -4, 4, 0], transition: { duration: 0.35 } });
    }
  };
  const [activeIndex, setActiveIndex] = useState(1);
  const [left, setLeft] = useState(() => Math.max(0, BIRTHDAY - Date.now()));
  const done = left === 0;

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
      document.documentElement.scrollTop = 0;
    }
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      const next = Math.max(0, BIRTHDAY - Date.now());
      setLeft(next);
      if (next === 0) window.clearInterval(id);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", { y: 18, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out", clearProps: "transform" });
      const reveal = (targets: string, trigger: string, stagger = 0) =>
        gsap.from(targets, { y: 28, opacity: 0, duration: 0.85, stagger, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger, start: "top 82%", once: true } });
      reveal("#letter .section-intro, #letter .envelope-stage", "#letter");
      reveal(".memories-section .section-heading", ".memories-section");
      reveal(".memory-gallery .memory-card", ".memory-gallery", 0.12);
      reveal(".wishes-section .wish-art, .wishes-section .wish-copy", ".wishes-section");
      reveal(".scratch-section .scratch-outer", ".scratch-section");
      reveal(".surprise-section .section-tag, .surprise-section .surprise-closed", "#surprise");
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const seconds = Math.floor(left / 1000);
  const units = [
    String(Math.floor(seconds / 86400)).padStart(2, "0"),
    String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0"),
    String(Math.floor((seconds % 3600) / 60)).padStart(2, "0"),
    String(seconds % 60).padStart(2, "0"),
  ];

  const openSurprise = () => {
    setCelebrate(true);
    window.setTimeout(() => setOpened(true), 650);
  };

  return (
    <main ref={rootRef} className="site-shell">
      {celebrate && <div className="sparkle-field" aria-hidden="true"><Sparkles /><Sparkles /><Sparkles /><Heart /></div>}
      {done && <div className="confetti-burst" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.08}s`, background: CONFETTI_COLORS[i % CONFETTI_COLORS.length] }} />)}</div>}
      <Navbar />

      <section className="hero" id="top">
        <div className="hero-media" aria-hidden="true">
          <img src="/hero.jpeg" alt="" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> a little something for you</p>
          <h1>Happy birthday,<br /><em>my favorite person.</em></h1>
          <p className="hero-lede">Today is a celebration of you — the light, the laughter, and all the lovely little ways you make life feel like home.</p>
          <a className="seal-button" href="#letter" onClick={(e) => { e.preventDefault(); scrollToSection("#letter"); }}><span className="relative z-10 flex items-center gap-[13px]"><span className="seal-icon"><Mail size={19} /></span><span>Open your birthday letter</span><ArrowRight size={17} /></span></a>
          {done ? <p className="countdown-done">Happy Birthday, Fasiha</p> : <div className="countdown flex items-center gap-2" aria-label="Countdown to Fasiha's birthday">{units.map((u, i) => <span key={i} className="contents"><span className="countdown-unit">{u}</span>{i < units.length - 1 && <span className="inline-flex items-center justify-center self-center leading-none text-[#fbf8f4]/70 -translate-y-[1px]">:</span>}</span>)}</div>}
          <p className="scroll-hint"><ArrowDown size={15} /> take your time, there is no rush</p>
        </div>
      </section>

      <section className="letter-section paper-section" id="letter">
        <div className="letter-hearts" aria-hidden="true">
          {letterHearts.map((h, i) => (
            <svg key={i} className="letter-heart" viewBox="0 0 24 24" fill="currentColor" style={{ left: h.left, width: h.size, height: h.size, color: h.color, "--op": h.opacity, "--dur": `${h.duration}s`, "--delay": `${h.delay}s` } as CSSProperties}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ))}
        </div>
        <div className="letter-content">
          <div className="section-tag">01 <span>the heart of it</span></div>
          <div className="letter-layout">
            <div className="section-intro"><p className="eyebrow terracotta">Dear Fasiha,</p><h2>If I could wrap up a feeling, <em>it would be this.</em></h2><div className="underline" /></div>
            <div className="envelope-stage">
              <AnimatePresence mode="wait" initial={false}>
                {!isLetterOpen ? (
                  <motion.div key="envelope" className="envelope" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12, scale: 0.96 }} transition={{ duration: 0.3 }}>
                    <motion.div className="envelope-flap" exit={{ rotateX: -165 }} transition={{ duration: 0.35 }} />
                    <div className="envelope-sheen" aria-hidden="true" />
                    <AnimatePresence mode="wait" initial={false}>
                      {!isPasswordOpen ? (
                        <motion.div key="seal" className="envelope-seal-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                          <motion.button className="wax-seal" onClick={() => setIsPasswordOpen(true)}><span className="relative z-10 flex flex-col items-center gap-[6px]"><Mail size={18} /><span>Open letter</span></span></motion.button>
                          <span className="envelope-caption">For Fasiha</span>
                        </motion.div>
                      ) : (
                        <motion.form key="password" className="envelope-password" onSubmit={unlockLetter} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                          <p className="password-prompt">Enter the nickname you say the most</p>
                          <motion.input animate={fieldControls} className="password-field" type="password" value={password} onChange={(e) => { setPassword(e.target.value); if (error) setError(""); }} placeholder="type it here" aria-label="Nickname password" autoComplete="off" autoFocus />
                          {error && <span className="password-error" role="alert">{error}</span>}
                          <button className="password-submit" type="submit"><span className="relative z-10">Unlock</span></button>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div key="letter" className="letter-card" initial={{ y: 60, opacity: 0, scale: 0.95 }} animate={{ y: 0, opacity: 1, scale: 1, rotate: 1.5 }} exit={{ y: 60, opacity: 0, scale: 0.95 }} transition={{ duration: 0.55, ease: "easeOut" }}>
                    <p>Everything between us started as a joke. We became such good friends that I do not even know when or how we started falling for each other. One of my favorite memories of you is how you used to jokingly propose to me indirectly, and whenever I turned you down as a joke, you would get so possessive and upset with me. I still smile every time I think about that.</p>
                    <p>I want to thank you for teaching me what love actually means. You taught me how to love and gave me so much of it without asking for anything back. You made me leave behind all my bad habits, like vaping, pods, and going out to clubs, and somehow made me addicted only to you.</p>
                    <p>On this 20th of December, my only prayer is that Allah keeps us together forever. The way He brought us into each other's lives and put this love in our hearts, I pray He makes our nikah happen soon, Inshallah. And I promise you that I will try my very best to convince my parents for us.</p>
                    <p className="signature">Always yours,<br /><span className="signature-name">Zohaib <Heart size={15} fill="currentColor" className="signature-heart" /></span></p>
                    <span className="paperclip">✳</span>
                    <button className="fold-back" onClick={() => setIsLetterOpen(false)}>Fold back</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section className="memories-section" id="memories">
        <div className="section-heading"><div><div className="section-tag">02 <span>THE GIRL I ADORE</span></div><h2>Every shade<br /><em>of you.</em></h2></div></div>
        <div className="memory-gallery">{memories.map((memory, index) => <motion.article className={`memory-card ${index === activeIndex ? "is-active" : ""}`} key={memory.title} onMouseEnter={() => setActiveIndex(index)} onClick={() => setActiveIndex(index)} animate={{ flex: index === activeIndex ? 3.2 : 1 }} transition={{ type: "spring", stiffness: 260, damping: 28 }}><img src={memory.image} alt={memory.title} className="memory-photo" /><span className="memory-number">{memory.num}</span>{index === activeIndex && <motion.div className="memory-caption" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><h3>{memory.title}</h3><p>{memory.tag}</p></motion.div>}</motion.article>)}</div>
      </section>


      <section className="wishes-section paper-section">
        <div className="wish-art"><div className="wish-circle"><span>✦</span><Heart fill="currentColor" size={30} /></div><div className="orbit orbit-one" /><div className="orbit orbit-two" /></div>
        <div className="wish-copy"><div className="section-tag">04 <span>for the year ahead</span></div><h2>May your days be full of <em>good things.</em></h2><p>More slow mornings. More reasons to dance in the kitchen. More “we should totally do that” moments that turn into stories we tell forever.</p><div className="wish-list"><span><Check /> dreams that feel like yours</span><span><Check /> people who celebrate your whole heart</span><span><Check /> magic in the middle of ordinary days</span></div></div>
      </section>

      <ScratchCard />

      <section className="song-section" aria-labelledby="song-title">
        <div className="song-inner">
          <p className="song-eyebrow"><span className="song-eyebrow-line" />03 our song</p>
          <h2 className="song-title" id="song-title">Dancing through the <em>snow.</em></h2>
          <p className="song-subtitle">“Somewhere between the music and the moment, it has always felt like us.”</p>
          <div className="song-frame">
            <svg className="song-scene" viewBox="0 0 580 520" role="img" aria-label="A paper-puppet couple, Zohaib and Fasiha, slow dancing under warm fairy lights while snow falls.">
              <defs>
                <radialGradient id="songNight" cx="50%" cy="62%" r="78%"><stop offset="0%" stopColor="#7d2a3a" /><stop offset="45%" stopColor="#571522" /><stop offset="100%" stopColor="#2a0810" /></radialGradient>
                <radialGradient id="songWarmGlow"><stop offset="0%" stopColor="#ffcf9a" stopOpacity="0.32" /><stop offset="100%" stopColor="#ffcf9a" stopOpacity="0" /></radialGradient>
                <radialGradient id="songBulb"><stop offset="0%" stopColor="#ffd9a0" stopOpacity="0.85" /><stop offset="100%" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient>
                <linearGradient id="songCoat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4d1b22" /><stop offset="100%" stopColor="#2b0e12" /></linearGradient>
                <linearGradient id="songDress" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fbf8f4" /><stop offset="100%" stopColor="#e7d3c8" /></linearGradient>
                <linearGradient id="songShawl" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#7f243b" /><stop offset="100%" stopColor="#6b1d2a" /></linearGradient>
                <linearGradient id="songHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a1f1a" /><stop offset="100%" stopColor="#1f100e" /></linearGradient>
              </defs>
              <rect width="580" height="520" fill="url(#songNight)" />
              <ellipse cx="300" cy="360" rx="240" ry="190" fill="url(#songWarmGlow)" />
              {[[90, 180, 50], [470, 150, 70], [380, 260, 40], [150, 280, 60]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#ffd9a0" opacity="0.04" />)}
              <path d="M 10 46 Q 145 106 290 64 Q 430 24 570 58" fill="none" stroke="rgba(243,237,230,0.45)" strokeWidth="1.2" />
              {SONG_BULBS.map(([cx, cy], i) => (
                <g key={i} className="song-bulb" style={{ "--delay": `${-i * 0.35}s` } as CSSProperties}>
                  <circle cx={cx} cy={cy} r="16" fill="url(#songBulb)" />
                  <circle cx={cx} cy={cy} r="4.2" fill="#ffe2ae" />
                </g>
              ))}
              <g aria-hidden="true">
                <text x="116" y="330" className="song-note" style={{ "--dur": "7.5s", "--delay": "-1s" } as CSSProperties}>♪</text>
                <text x="438" y="318" className="song-note" style={{ "--dur": "8.5s", "--delay": "-3.5s" } as CSSProperties}>♫</text>
                <text x="182" y="390" className="song-note" style={{ "--dur": "9s", "--delay": "-5.5s" } as CSSProperties}>♫</text>
                <text x="382" y="386" className="song-note" style={{ "--dur": "8s", "--delay": "-2s" } as CSSProperties}>♪</text>
                <text x="150" y="350" className="song-floatheart" style={{ "--dur": "10s", "--delay": "-4s" } as CSSProperties}>♥</text>
                <text x="410" y="346" className="song-floatheart" style={{ "--dur": "11s", "--delay": "-7s" } as CSSProperties}>♥</text>
                <text x="234" y="320" className="song-floatheart" style={{ "--dur": "9.5s", "--delay": "-2.5s" } as CSSProperties}>♥</text>
                <text x="348" y="330" className="song-floatheart" style={{ "--dur": "10.5s", "--delay": "-6s" } as CSSProperties}>♥</text>
              </g>
              <path d="M0 438 Q120 420 290 430 Q440 438 580 424 L580 520 L0 520 Z" fill="#f3ede6" />
              <path d="M0 462 Q160 448 320 456 Q460 462 580 450 L580 520 L0 520 Z" fill="#fbf8f4" opacity="0.85" />
              <ellipse cx="305" cy="438" rx="86" ry="10" fill="#4e0f1f" opacity="0.25" />
              <g className="song-couple">
                <g className="song-zohaib">
                  <path d="M241 330 L236 430 L254 430 L259 332 Z" fill="#2b0e12" />
                  <path d="M262 330 L270 430 L288 430 L281 330 Z" fill="#260c0f" />
                  <ellipse cx="242" cy="434" rx="14" ry="5.5" fill="#1c0709" />
                  <ellipse cx="281" cy="434" rx="14" ry="5.5" fill="#1c0709" />
                  <path d="M231 194 Q226 258 226 340 Q258 348 290 340 Q294 262 285 194 Q258 180 231 194 Z" fill="url(#songCoat)" />
                  <path d="M258 184 L248 218 L258 236 L268 218 Z" fill="#f3ede6" opacity="0.85" />
                  <path d="M241 190 L258 236 L247 226 Z" fill="#6b1d2a" />
                  <path d="M275 190 L258 236 L269 226 Z" fill="#6b1d2a" />
                  <circle cx="258" cy="260" r="2.6" fill="#d9b38c" />
                  <circle cx="258" cy="286" r="2.6" fill="#d9b38c" />
                  <path d="M230 330 Q258 338 288 330" stroke="#6b1d2a" strokeWidth="1.5" fill="none" opacity="0.5" />
                  <g className="song-head song-head-z">
                    <rect x="249" y="162" width="14" height="18" rx="4" fill="#e2b497" />
                    <circle cx="256" cy="148" r="23" fill="#f0cdb2" />
                    <path d="M233 147 Q231 119 256 118 Q281 118 279 147 Q272 131 256 132 Q241 132 233 147 Z" fill="url(#songHair)" />
                    <path d="M244 146 q4 4 8 0" stroke="#5a2c2a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                    <path d="M261 146 q4 4 8 0" stroke="#5a2c2a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                    <path d="M251 158 q5 4 10 0" stroke="#8a4444" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                    <circle cx="241" cy="155" r="4" fill="#e08f8f" opacity="0.4" />
                    <circle cx="271" cy="155" r="4" fill="#e08f8f" opacity="0.4" />
                  </g>
                </g>
                <g className="song-fasiha">
                  <ellipse cx="325" cy="434" rx="12" ry="5" fill="#3a1418" />
                  <ellipse cx="352" cy="430" rx="11" ry="4.5" fill="#3a1418" />
                  <g className="song-skirt">
                    <path d="M316 290 Q301 356 281 420 Q311 436 344 424 Q365 437 385 421 Q360 352 348 290 Z" fill="url(#songDress)" />
                    <path d="M285 412 Q330 430 381 413" stroke="#6b1d2a" strokeWidth="2.2" fill="none" opacity="0.35" />
                    <path d="M298 380 Q332 392 366 382" stroke="#6b1d2a" strokeWidth="1.2" fill="none" opacity="0.2" />
                    <circle cx="312" cy="400" r="2" fill="#6b1d2a" opacity="0.25" />
                    <circle cx="340" cy="410" r="2.2" fill="#6b1d2a" opacity="0.25" />
                    <circle cx="360" cy="396" r="1.8" fill="#6b1d2a" opacity="0.25" />
                  </g>
                  <path d="M315 198 Q332 186 350 198 L347 292 L317 292 Z" fill="url(#songDress)" />
                  <rect x="315" y="284" width="34" height="9" rx="4" fill="#6b1d2a" />
                  <path d="M311 202 Q332 183 355 202 L365 246 Q354 256 345 238 L332 224 L318 240 Q309 252 299 238 Z" fill="url(#songShawl)" />
                  <path d="M318 240 Q309 252 299 238" stroke="#f3ede6" strokeWidth="1.4" fill="none" opacity="0.45" />
                  <g className="song-braid">
                    <path d="M351 162 Q363 180 356 200 Q365 212 358 230" stroke="url(#songHair)" strokeWidth="10" strokeLinecap="round" fill="none" />
                    <path d="M354 176 l7 4 M354 192 l7 4 M355 208 l7 4" stroke="#4e0f1f" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
                    <circle cx="358" cy="232" r="4.5" fill="#6b1d2a" />
                  </g>
                  <g className="song-head song-head-f">
                    <rect x="327" y="180" width="12" height="18" rx="4" fill="#e2b497" />
                    <circle cx="333" cy="166" r="21" fill="#f3d2b8" />
                    <path d="M312 165 Q310 138 334 137 Q357 137 355 165 Q348 150 334 150 Q319 150 312 165 Z" fill="url(#songHair)" />
                    <circle cx="350" cy="143" r="10" fill="url(#songHair)" />
                    <path d="M347 152 l6 4" stroke="#6b1d2a" strokeWidth="2" strokeLinecap="round" />
                    <path d="M321 164 q4 4 8 0" stroke="#5a2c2a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                    <path d="M337 164 q4 4 8 0" stroke="#5a2c2a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                    <path d="M328 175 q5 4 10 0" stroke="#8a4444" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                    <circle cx="320" cy="172" r="3.6" fill="#e08f8f" opacity="0.4" />
                    <circle cx="347" cy="172" r="3.6" fill="#e08f8f" opacity="0.4" />
                    <circle cx="353" cy="176" r="2" fill="#ffd9a0" />
                  </g>
                </g>
                <g className="song-arm song-arm-f-shoulder">
                  <path d="M319 207 Q298 234 278 201" stroke="#6b1d2a" strokeWidth="11" strokeLinecap="round" fill="none" />
                  <circle cx="275" cy="199" r="5.5" fill="#f3d2b8" />
                </g>
                <g className="song-arm song-arm-f-hold">
                  <path d="M350 208 Q344 250 307 250" stroke="#6b1d2a" strokeWidth="11" strokeLinecap="round" fill="none" />
                  <circle cx="305" cy="250" r="5.5" fill="#f3d2b8" />
                </g>
                <g className="song-arm song-arm-z-hold">
                  <path d="M235 213 Q252 260 299 250" stroke="#3a1418" strokeWidth="15" strokeLinecap="round" fill="none" />
                  <circle cx="301" cy="249" r="6" fill="#e8bd9e" />
                </g>
                <g className="song-arm song-arm-z-waist">
                  <path d="M280 209 Q314 228 322 291" stroke="#3a1418" strokeWidth="15" strokeLinecap="round" fill="none" />
                  <circle cx="323" cy="293" r="6" fill="#e8bd9e" />
                </g>
              </g>
              {SONG_SNOW.map((p, i) => <circle key={i} className="song-snow" cx={p.cx} cy="-10" r={p.r} fill="#fbf8f4" style={{ "--drift1": `${p.drift}px`, "--drift2": `${-p.drift * 0.6}px`, "--dur": `${p.dur}s`, "--delay": `${p.delay}s`, "--op": p.op } as CSSProperties} />)}
            </svg>
          </div>
          <p className="song-caption">Fasiha &amp; Zohaib <Heart size={11} fill="currentColor" aria-hidden="true" /></p>
        </div>
      </section>

      <section className={`surprise-section ${opened ? "is-open" : ""}`} id="surprise">
        <div className="surprise-glow" aria-hidden="true" />
        <div className="surprise-atmosphere" aria-hidden="true">
          <div className="sp-frame"><span className="sp-tl" /><span className="sp-tr" /><span className="sp-bl" /><span className="sp-br" /></div>
          <span className="sp-ring sp-ring-1" />
          <span className="sp-ring sp-ring-2" />
          {SP_DOTS.map((p, i) => <span key={`d${i}`} className="sp-dot" style={{ left: p.x, top: p.y, width: p.s, height: p.s, "--o": p.o, "--d": `${p.d}s`, "--delay": `${p.delay}s` } as CSSProperties} />)}
          {SP_STARS.map((p, i) => <span key={`s${i}`} className="sp-star" style={{ left: p.x, top: p.y, width: p.s, height: p.s, "--o": p.o, "--d": `${p.d}s`, "--delay": `${p.delay}s` } as CSSProperties} />)}
          {SP_DUST.map((p, i) => <span key={`h${i}`} className={`sp-dust${p.heart ? " is-heart" : ""}`} style={{ left: p.x, width: p.heart ? undefined : p.s, height: p.heart ? undefined : p.s, fontSize: p.heart ? p.s * 1.4 : undefined, "--o": p.o, "--d": `${p.d}s`, "--delay": `${p.delay}s` } as CSSProperties}>{p.heart ? "♥" : ""}</span>)}
        </div>
        <div className="section-tag">04 <span>one last thing</span></div>
        {!opened ? (
          <div className="surprise-closed mx-auto flex w-full max-w-xl flex-col items-center gap-6 px-4 py-20 text-center">
            <p className="eyebrow">Psst. I saved something for you.</p>
            <h2>Ready for your<br /><em>final surprise?</em></h2>
            <p>It is small, it is sincere, and it is entirely yours.</p>
            <button className="open-button" onClick={openSurprise}><span className="relative z-10 flex items-center gap-[11px]"><Gift size={19} /> open the surprise</span></button>
          </div>
        ) : (
          <div className="surprise-open mx-auto flex w-full max-w-xl flex-col items-center gap-6 px-4 py-20 text-center">
            <p className="eyebrow"><Heart size={11} fill="currentColor" aria-hidden="true" /> for the birthday girl <Heart size={11} fill="currentColor" aria-hidden="true" /></p>
            <h2>You are loved<br /><em>more than you know.</em></h2>
            <div className="wish-candle">
              {wished && <div className="wish-sparks" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ "--x": `${((i * 53) % 160) - 80}px`, "--y": `${-30 - ((i * 29) % 70)}px`, "--d": `${(i % 5) * 0.05}s`, background: CONFETTI_COLORS[i % CONFETTI_COLORS.length] } as CSSProperties} />)}</div>}
              <div className={`wish-glow${wished ? " is-out" : ""}`} aria-hidden="true" />
              <svg className="wish-candle-svg" viewBox="0 0 120 158" aria-hidden="true">
                <ellipse cx="60" cy="148" rx="44" ry="7" fill="#f3ede6" opacity="0.85" />
                <ellipse cx="60" cy="145.5" rx="37" ry="5.5" fill="#fbf8f4" />
                <path d="M28 104 h64 v28 a8 8 0 0 1 -8 8 h-48 a8 8 0 0 1 -8 -8 z" fill="#f3ede6" />
                <rect x="28" y="119" width="64" height="5" fill="#c98a96" opacity="0.55" />
                <rect x="27" y="95" width="66" height="13" fill="#fbf8f4" />
                {[32, 46, 60, 74, 88].map((cx) => <circle key={cx} cx={cx} cy="97" r="9" fill="#fbf8f4" />)}
                <circle cx="41" cy="100" r="1.4" fill="#c98a96" opacity="0.7" />
                <circle cx="79" cy="100" r="1.4" fill="#c98a96" opacity="0.7" />
                <rect x="54" y="50" width="12" height="52" rx="3" fill="#fbf8f4" stroke="#e6d8ca" strokeWidth="0.8" />
                <path d="M55 64 l10 -5 M55 78 l10 -5 M55 92 l10 -5" stroke="#c98a96" strokeWidth="2.2" opacity="0.75" />
                <line x1="60" y1="50" x2="60" y2="42" stroke="#4e0f1f" strokeWidth="1.6" strokeLinecap="round" />
                {!wished && <g className="wish-flame"><path d="M60 44 C53 36 54 27 60 15 C66 27 67 36 60 44 Z" fill="#f0b56a" /><path d="M60 41 C56.5 36 57 30 60 24 C63 30 63.5 36 60 41 Z" fill="#ffe7a8" /></g>}
              </svg>
              {wished && <div className="wish-smoke" aria-hidden="true"><span /><span /><span /></div>}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              {!wished ? (
                <motion.div key="prompt" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <button className="wish-button" onClick={() => setWished(true)}><span className="relative z-10">Make a wish &amp; blow the candle</span></button>
                </motion.div>
              ) : (
                <motion.div key="wished" className="wish-done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                  <p>I hope every wish of yours comes true this year, Fasiha.</p>
                  <span className="wish-sign">Zohaib</span>
                  <button className="wish-relight" onClick={() => setWished(false)}>Relight</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </section>

      <footer><span>made especially for you</span><Heart size={13} fill="currentColor" /><span>with all my love, ZOHAIB</span></footer>
    </main>
  );
}
