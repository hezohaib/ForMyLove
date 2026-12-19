import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";

const moments = [
  { id: 1, number: "01", date: "11 Oct 2026", title: "Our first big fight", caption: "This was our first big fight over some random argument. I do not even remember what the argument was about, we just stayed on video call looking at each other like this all day. The funny part is you were in your pms phase, and once we made up, we laughed and joked around so much.", image: "/moments/moment-1.jpeg" },
  { id: 2, number: "02", date: "2 Nov 2026", title: "Your glasses moment", caption: "That day we were on video call while you were making a test for your tuition students. You kept me on the call and said you were busy writing their test. Since your eyesight is weak, you put your glasses on, and I started laughing and jokingly commented that you looked like a pornstar.", image: "/moments/moment-2.jpeg" },
  { id: 3, number: "03", date: "8 Nov 2026", title: "The red dress and glasses", caption: "That day your aunt visited your home and you got all dressed up. You wore a red dress for the first time just to show me. When you came on the call, we were joking around and I asked you to put your glasses on. You wore them, looked so funny, and I captured the moment.", image: "/moments/moment-3.jpeg" },
  { id: 4, number: "04", date: "16 Nov 2026", title: "Pasta after a shower", caption: "That day it was the weekend and I was off at home. You had just come out of the shower and were eating pasta like you were starving. You were in your pms phase and your mood was off too, and I captured the moment because you looked so cute.", image: "/moments/moment-4.jpeg" },
  { id: 5, number: "05", date: "19 Nov 2026", title: "The bun and lipstick", caption: "That day your hair kept falling on your face, so I told you to tie it in a bun. You made the bun, and then I told you to take it off because it did not look good. Before that, I asked you to put lipstick on, and once you did, I told you to wipe it off. You got cutely annoyed with me, I loved it, so I saved the moment.", image: "/moments/moment-5.jpeg" },
  { id: 6, number: "06", date: "11 Nov 2026", title: "The bicep reaction", caption: "That day we were on a call and you said you were feeling hungry. I flexed my bicep and told you to eat that instead. You gave the most shocked and cute reaction all of a sudden, so I saved the moment.", image: "/moments/moment-6.jpeg" },
  { id: 7, number: "07", date: "8 Nov 2026", title: "A shy, pink moment", caption: "That day for the first time on our video call you took your shirt off when I asked. You were so scared that your mom or dad might walk into the room, and I kept reassuring you that no one would come. You looked so cute and all pink that I saved the moment.", image: "/moments/moment-7.jpeg" },
  { id: 8, number: "08", date: "12 Nov 2026", title: "No more screenshots", caption: "That day we had so much fun on call, and I kept taking screenshots the whole time. At the end you did not like it and got annoyed with me. You looked so cute getting mad and ordering me to just enjoy the moment instead of taking screenshots. Now you are so used to it that if I do not take a screenshot, you think I am not even enjoying it.", image: "/moments/moment-8.jpeg" },
  { id: 9, number: "09", date: "14 Nov 2026", title: "The anklet on call", caption: "That day we were just casually talking on call and you brought up anklets. I told you I really like them, and you said you actually had one. You put it on and showed it to me right there. It made me feel so good that you do all these little things for me, and it looked so pretty on you that I saved the moment.", image: "/moments/moment-9.jpeg" },
  { id: 10, number: "10", date: "14 Nov 2026", title: "Teasing me on call", caption: "That day the veins on your hands were showing, and you kept teasing me by showing your hands, your cleavage, and your lips. I was enjoying that moment so much that I saved it.", image: "/moments/moment-10.jpeg" },
  { id: 11, number: "11", date: "12 Dec 2026", title: "Two fingers and a joke", caption: "That day I was just messing around, pretending to smoke with my fingers in my imagination. You turned it into a joke and started kissing me with two fingers. That was so cute that I saved the moment.", image: "/moments/moment-11.jpeg" },
  { id: 12, number: "12", date: "2 Nov 2026", title: "Skincare and dancing on call", caption: "That day for the first time you did your skincare routine right in front of me on call. Usually you would go do it on your own and never in front of me, but that day you stayed. I loved watching you do it in such a funny way, vibing, enjoying yourself, and dancing while doing your skincare, so I saved the moment.", image: "/moments/moment-12.jpeg" },
  { id: 13, number: "13", date: "12 Dec 2026", title: "Black nail paint for me", caption: "That day for the first time you put on black nail paint just for me. You kept flexing your nails and talking about how hard it was to apply. You kept showing them off again and again, and I figured out what you were doing. You were making these cute faces just to get kisses from me, so I captured the moment.", image: "/moments/moment-13.jpeg" },
  { id: 14, number: "14", date: "18 Dec 2026", title: "Nine or nine thirty", caption: "This happened just last Friday when we had not talked all day and were finally on call in the evening. You said you were leaving, and I told you to come back at nine thirty. You reminded me that I had said nine before and now nine thirty, making these cute angry expressions, so I saved the moment.", image: "/moments/moment-14.jpeg" },
];

export default function Moments() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".moments-hero .eyebrow, .moments-hero h1, .moments-hero > p:last-child", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".moments-hero", start: "top 82%", once: true },
      });
      gsap.set(".moment-frame", { transition: "none" });
      gsap.from(".moment-frame", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity,transition",
        scrollTrigger: { trigger: ".film-band", start: "top 82%", once: true },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let nearest = 0;
    let best = Infinity;
    frameRefs.current.forEach((frame, i) => {
      if (!frame) return;
      const frameCenter = frame.offsetLeft + frame.offsetWidth / 2;
      const dist = Math.abs(frameCenter - center);
      if (dist < best) {
        best = dist;
        nearest = i;
      }
    });
    setActiveIndex(nearest);
  };

  const goTo = (index: number) => {
    const next = Math.max(0, Math.min(moments.length - 1, index));
    frameRefs.current[next]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const active = moments[activeIndex];
  const progress = moments.length > 1 ? (activeIndex / (moments.length - 1)) * 100 : 100;

  return (
    <main ref={rootRef} className="site-shell">
      <Navbar />

      <section className="moments-hero">
        <p className="eyebrow">MOMENTS</p>
        <h1>Every call, <em>kept close.</em></h1>
        <p>Just our quiet video call memories, one by one.</p>
      </section>

      <section className="film-band">
        <div className="film-sprockets" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, i) => <span key={i} />)}
        </div>
        <div className="moment-track" ref={trackRef} onScroll={onScroll}>
          {moments.map((moment, i) => (
            <button
              type="button"
              key={moment.id}
              ref={(el) => { frameRefs.current[i] = el; }}
              className={`moment-frame${i === activeIndex ? " is-active" : ""}`}
              onClick={() => (i === activeIndex ? setLightbox(true) : goTo(i))}
              aria-label={i === activeIndex ? `View ${moment.title} in fullscreen` : `Show ${moment.title}`}
            >
              <img src={moment.image} alt={moment.title} loading="lazy" />
            </button>
          ))}
        </div>
        <div className="film-sprockets" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, i) => <span key={i} />)}
        </div>
      </section>

      <section className="moments-caption">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="moment-caption-inner"
          >
            <div className="moment-caption-meta">
              <span className="moment-index">{active.number} / {String(moments.length).padStart(2, "0")}</span>
              <span className="moment-date">{active.date}</span>
            </div>
            <h2>{active.title}</h2>
            <p>{active.caption}</p>
          </motion.div>
        </AnimatePresence>

        <div className="moment-controls">
          <button type="button" className="moment-arrow" onClick={() => goTo(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous moment">
            <ChevronLeft size={18} />
          </button>
          <div className="moment-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <button type="button" className="moment-arrow" onClick={() => goTo(activeIndex + 1)} disabled={activeIndex === moments.length - 1} aria-label="Next moment">
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {lightbox && (
        <div className="moment-lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setLightbox(false)}>
          <button type="button" className="moment-lightbox-close" onClick={() => setLightbox(false)} aria-label="Close">×</button>
          <img src={active.image} alt={active.title} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </main>
  );
}
