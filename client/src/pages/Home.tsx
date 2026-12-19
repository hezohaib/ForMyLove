import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { ArrowDown, ArrowRight, Cake, Check, Gift, Heart, Mail, Sparkles, Star } from "lucide-react";
import Navbar from "@/components/Navbar";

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
    const id = window.setInterval(() => {
      const next = Math.max(0, BIRTHDAY - Date.now());
      setLeft(next);
      if (next === 0) window.clearInterval(id);
    }, 1000);
    return () => window.clearInterval(id);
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
    <main className="site-shell">
      {celebrate && <div className="sparkle-field" aria-hidden="true"><Sparkles /><Sparkles /><Sparkles /><Heart /></div>}
      {done && <div className="confetti-burst" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.08}s`, background: CONFETTI_COLORS[i % CONFETTI_COLORS.length] }} />)}</div>}
      <Navbar home />

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> a little something for you</p>
          <h1>Happy birthday,<br /><em>my favorite person.</em></h1>
          <p className="hero-lede">Today is a celebration of you — the light, the laughter, and all the lovely little ways you make life feel like home.</p>
          <a className="seal-button" href="#letter"><span className="seal-icon"><Mail size={19} /></span><span>Open your birthday letter</span><ArrowRight size={17} /></a>
          {done ? <p className="countdown-done">Happy Birthday, Fasiha</p> : <div className="countdown" aria-label="Countdown to Fasiha's birthday">{units.map((u, i) => <span className="countdown-unit" key={i}>{u}</span>)}</div>}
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
                          <motion.button className="wax-seal" onClick={() => setIsPasswordOpen(true)} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}><Mail size={18} /><span>Open letter</span></motion.button>
                          <span className="envelope-caption">For Fasiha</span>
                        </motion.div>
                      ) : (
                        <motion.form key="password" className="envelope-password" onSubmit={unlockLetter} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                          <p className="password-prompt">Enter the nickname you say the most</p>
                          <motion.input animate={fieldControls} className="password-field" type="password" value={password} onChange={(e) => { setPassword(e.target.value); if (error) setError(""); }} placeholder="type it here" aria-label="Nickname password" autoComplete="off" autoFocus />
                          {error && <span className="password-error" role="alert">{error}</span>}
                          <button className="password-submit" type="submit">Unlock</button>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div key="letter" className="letter-card" initial={{ y: 60, opacity: 0, scale: 0.95 }} animate={{ y: 0, opacity: 1, scale: 1, rotate: 1.5 }} exit={{ y: 60, opacity: 0, scale: 0.95 }} transition={{ duration: 0.55, ease: "easeOut" }}>
                    <p>Everything between us started as a joke. We became such good friends that I do not even know when or how we started falling for each other. One of my favorite memories of you is how you used to jokingly propose to me indirectly, and whenever I turned you down as a joke, you would get so possessive and upset with me. I still smile every time I think about that.</p>
                    <p>I want to thank you for teaching me what love actually means. You taught me how to love and gave me so much of it without asking for anything back. You made me leave behind all my bad habits, like vaping, pods, and going out to clubs, and somehow made me addicted only to you.</p>
                    <p>On this 20th of December, my only prayer is that Allah keeps us together forever. The way He brought us into each other's lives and put this love in our hearts, I pray He makes our nikah happen soon, Inshallah. And I promise you that I will try my very best to convince my parents for us.</p>
                    <p className="signature">Always yours,<br /><span>Zohaib</span> <Heart size={14} fill="currentColor" /></p>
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

      <section className={`surprise-section ${opened ? "is-open" : ""}`} id="surprise">
        <div className="surprise-glow" /><div className="section-tag">04 <span>one last thing</span></div>
        {!opened ? <div className="surprise-closed"><p className="eyebrow">Psst. I saved something for you.</p><h2>Ready for your<br /><em>final surprise?</em></h2><p>It is small, it is sincere, and it is entirely yours.</p><button className="open-button" onClick={openSurprise}><Gift size={20} /> open the surprise <span>✦</span></button></div> : <div className="surprise-open"><p className="eyebrow">for the birthday girl</p><h2>You are loved<br /><em>more than you know.</em></h2><div className="wish-candle">
            {wished && <div className="wish-sparks" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ "--x": `${((i * 53) % 160) - 80}px`, "--y": `${-30 - ((i * 29) % 70)}px`, "--d": `${(i % 5) * 0.05}s`, background: CONFETTI_COLORS[i % CONFETTI_COLORS.length] } as CSSProperties} />)}</div>}
            <div className={`wish-glow${wished ? " is-out" : ""}`} />
            <svg className="wish-candle-svg" viewBox="0 0 40 130" aria-hidden="true">
              <rect x="15" y="52" width="10" height="66" rx="4" fill="#fbf8f4" />
              <rect x="15" y="52" width="4" height="66" rx="2" fill="#f3ede6" />
              <line x1="20" y1="52" x2="20" y2="44" stroke="#4e0f1f" strokeWidth="1.6" />
              {!wished && <g className="wish-flame"><path d="M20 44 C14 36 15 26 20 16 C25 26 26 36 20 44Z" fill="#ffd27a" /><path d="M20 42 C17 37 17.5 31 20 25 C22.5 31 23 37 20 42Z" fill="#fff3c4" /></g>}
            </svg>
            {wished && <div className="wish-smoke" aria-hidden="true"><span /><span /><span /></div>}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            {!wished ? (
              <motion.div key="prompt" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <button className="wish-button" onClick={() => setWished(true)}>Make a wish &amp; blow the candle</button>
              </motion.div>
            ) : (
              <motion.div key="wished" className="wish-done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <p>I hope every wish of yours comes true this year, Fasiha.</p>
                <span className="wish-sign">Zohaib</span>
                <button className="wish-relight" onClick={() => setWished(false)}>Relight</button>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="final-heart"><Heart fill="currentColor" size={24} /></div></div>}
      </section>

      <footer><span>made especially for you</span><Heart size={13} fill="currentColor" /><span>with all my love, Your Name</span></footer>
    </main>
  );
}
