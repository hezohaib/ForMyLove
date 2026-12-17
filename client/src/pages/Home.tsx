import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Cake, Check, Gift, Heart, Mail, Sparkles, Star } from "lucide-react";
import Navbar from "@/components/Navbar";

const memories = [
  { num: "01", title: "That Smile", tag: "Always my favorite view", image: "/mem1.jpeg" },
  { num: "02", title: "Pure Glow", tag: "Effortlessly unforgettable", image: "/mem2.jpeg" },
  { num: "03", title: "Those Eyes", tag: "Where my heart stays", image: "/mem3.jpeg" },
];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [activeIndex, setActiveIndex] = useState(1);

  const openSurprise = () => {
    setCelebrate(true);
    window.setTimeout(() => setOpened(true), 650);
  };

  return (
    <main className="site-shell">
      {celebrate && <div className="sparkle-field" aria-hidden="true"><Sparkles /><Sparkles /><Sparkles /><Heart /></div>}
      <Navbar home />

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> a little something for you</p>
          <h1>Happy birthday,<br /><em>my favorite person.</em></h1>
          <p className="hero-lede">Today is a celebration of you — the light, the laughter, and all the lovely little ways you make life feel like home.</p>
          <a className="seal-button" href="#letter"><span className="seal-icon"><Mail size={19} /></span><span>Open your birthday letter</span><ArrowRight size={17} /></a>
          <p className="scroll-hint"><ArrowDown size={15} /> take your time, there is no rush</p>
        </div>
      </section>

      <section className="letter-section paper-section" id="letter">
        <div className="section-tag">01 <span>the heart of it</span></div>
        <div className="letter-layout">
          <div className="section-intro"><p className="eyebrow terracotta">Dear Fasiha,</p><h2>If I could wrap up a feeling, <em>it would be this.</em></h2><div className="underline" /></div>
          <div className="letter-card">
            <p>There are people who walk into your life and quietly change the color of everything. You are that person for me, Fasiha. Every ordinary day feels lighter, warmer, and worth remembering just because you are in it.</p>
            <p>Thank you for every soft moment, every laugh that makes everything else disappear, and for simply being you. On your birthday, I just want you to know how deeply you are appreciated and loved — today and always.</p>
            <p className="signature">With all my love,<br /><span>Zohaib</span> <Heart size={14} fill="currentColor" /></p>
            <span className="paperclip">✳</span>
          </div>
        </div>
      </section>

      <section className="memories-section" id="memories">
        <div className="section-heading"><div><div className="section-tag">02 <span>THE GIRL I ADORE</span></div><h2>Every shade<br /><em>of you.</em></h2></div></div>
        <div className="memory-gallery">{memories.map((memory, index) => <motion.article className={`memory-card ${index === activeIndex ? "is-active" : ""}`} key={memory.title} onMouseEnter={() => setActiveIndex(index)} onClick={() => setActiveIndex(index)} animate={{ flex: index === activeIndex ? 3.2 : 1 }} transition={{ type: "spring", stiffness: 260, damping: 28 }}><img src={memory.image} alt={memory.title} className="memory-photo" /><span className="memory-number">{memory.num}</span>{index === activeIndex && <motion.div className="memory-caption" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><h3>{memory.title}</h3><p>{memory.tag}</p></motion.div>}</motion.article>)}</div>
      </section>

      <section className="wishes-section paper-section">
        <div className="wish-art"><div className="wish-circle"><span>✦</span><Heart fill="currentColor" size={30} /></div><div className="orbit orbit-one" /><div className="orbit orbit-two" /></div>
        <div className="wish-copy"><div className="section-tag">03 <span>for the year ahead</span></div><h2>May your days be full of <em>good things.</em></h2><p>More slow mornings. More reasons to dance in the kitchen. More “we should totally do that” moments that turn into stories we tell forever.</p><div className="wish-list"><span><Check /> dreams that feel like yours</span><span><Check /> people who celebrate your whole heart</span><span><Check /> magic in the middle of ordinary days</span></div></div>
      </section>

      <section className={`surprise-section ${opened ? "is-open" : ""}`} id="surprise">
        <div className="surprise-glow" /><div className="section-tag">04 <span>one last thing</span></div>
        {!opened ? <div className="surprise-closed"><p className="eyebrow">Psst… I saved something for you.</p><h2>Ready for your<br /><em>final surprise?</em></h2><p>It is small, it is sincere, and it is entirely yours.</p><button className="open-button" onClick={openSurprise}><Gift size={20} /> open the surprise <span>✦</span></button></div> : <div className="surprise-open"><div className="confetti-word">Hooray!</div><p className="eyebrow">for the birthday girl</p><h2>You are loved<br /><em>more than you know.</em></h2><p>Now go make a wish. Then come find me — your real birthday hug is waiting.</p><div className="final-heart"><Heart fill="currentColor" size={24} /></div><button className="tiny-reset" onClick={() => { setOpened(false); setCelebrate(false); }}>read it again</button></div>}
      </section>

      <footer><span>made especially for you</span><Heart size={13} fill="currentColor" /><span>with all my love, Your Name</span></footer>
    </main>
  );
}
