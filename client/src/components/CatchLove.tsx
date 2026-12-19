import { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";

const TARGET = 50;
const ITEM = 26;
const BASKET_W = 78;
const BASKET_H = 40;
const BASKET_OFFSET = 14;

type Falling = { id: number; x: number; y: number; vy: number; kind: "heart" | "sparkle" | "kiss" };

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), Math.max(min, max));

const DiamondIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#6b1d2a" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 4h12l4 5-10 12L2 9l4-5z" />
    <path d="M2 9h20" />
    <path d="M6 4l3 5 3 12 3-12 3-5" />
    <path d="M9 9l3-5 3 5" />
  </svg>
);

const KissIcon = ({ tilt }: { tilt: number }) => (
  <svg viewBox="0 0 32 24" width="28" height="22" fill="#6b1d2a" style={{ transform: `rotate(${tilt}deg)` }} aria-hidden="true">
    <path d="M2 12C5 5.5 11 4 16 8C21 4 27 5.5 30 12C25 11 20 12.2 16 12.6C12 12.2 7 11 2 12Z" />
    <path d="M3 13.4C7 19.8 11.8 21.5 16 21.5C20.2 21.5 25 19.8 29 13.4C24.5 14.4 20 14.5 16 14.5C12 14.5 7.5 14.4 3 13.4Z" />
  </svg>
);

export default function CatchLove() {
  const [phase, setPhase] = useState<"idle" | "playing" | "won">("idle");
  const [caught, setCaught] = useState(0);
  const [items, setItems] = useState<Falling[]>([]);
  const boxRef = useRef<HTMLDivElement>(null);
  const basketRef = useRef<HTMLDivElement>(null);
  const itemEls = useRef(new Map<number, HTMLDivElement>());
  const itemsRef = useRef<Falling[]>([]);
  const caughtRef = useRef(0);
  const basketX = useRef(0);
  const targetX = useRef(0);
  const nextId = useRef(0);

  const setItemsBoth = (next: Falling[]) => {
    itemsRef.current = next;
    setItems(next);
  };

  const moveTo = (clientX: number) => {
    const box = boxRef.current;
    if (!box || phase !== "playing") return;
    const rect = box.getBoundingClientRect();
    targetX.current = clamp(clientX - rect.left, BASKET_W / 2, rect.width - BASKET_W / 2);
  };

  const start = () => {
    const box = boxRef.current;
    if (!box) return;
    setItemsBoth([]);
    caughtRef.current = 0;
    setCaught(0);
    basketX.current = targetX.current = box.clientWidth / 2;
    setPhase("playing");
  };

  useEffect(() => {
    if (phase !== "playing") return;
    const box = boxRef.current;
    if (!box) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const rect = box.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      e.preventDefault();
      targetX.current = clamp(targetX.current + (e.key === "ArrowLeft" ? -36 : 36), BASKET_W / 2, rect.width - BASKET_W / 2);
    };
    window.addEventListener("keydown", onKey);

    let raf = 0;
    let last = performance.now();
    let spawnIn = 0.25;

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const w = box.clientWidth;
      const boxH = box.clientHeight;
      const basketTop = boxH - BASKET_OFFSET - BASKET_H;

      basketX.current += (targetX.current - basketX.current) * Math.min(1, dt * 14);
      if (basketRef.current) basketRef.current.style.transform = `translate3d(${basketX.current - BASKET_W / 2}px,0,0)`;

      spawnIn -= dt;
      if (spawnIn <= 0) {
        spawnIn = 0.3 + Math.random() * 0.22;
        const roll = Math.random();
        const item: Falling = {
          id: nextId.current++,
          x: Math.random() * Math.max(0, w - ITEM),
          y: -ITEM,
          vy: 100 + Math.random() * 70,
          kind: roll < 0.34 ? "heart" : roll < 0.67 ? "kiss" : "sparkle",
        };
        setItemsBoth([...itemsRef.current, item]);
      }

      let caughtNow = false;
      const kept: Falling[] = [];
      for (const item of itemsRef.current) {
        item.y += item.vy * dt;
        const bottom = item.y + ITEM;
        const inBasket =
          bottom >= basketTop &&
          bottom <= basketTop + BASKET_H &&
          Math.abs(item.x + ITEM / 2 - basketX.current) <= BASKET_W / 2 + 6;
        if (inBasket) {
          caughtNow = true;
          caughtRef.current += 1;
          continue;
        }
        if (item.y > boxH + ITEM) continue;
        kept.push(item);
        const el = itemEls.current.get(item.id);
        if (el) el.style.transform = `translate3d(${item.x}px,${item.y}px,0)`;
      }

      if (caughtNow) {
        setCaught(caughtRef.current);
        if (caughtRef.current >= TARGET) {
          setItemsBoth([]);
          setPhase("won");
          return;
        }
        setItemsBoth(kept);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
    };
  }, [phase]);

  return (
    <section className="catch-section">
      <div className="section-tag">02 <span>a little game</span></div>
      <div className="section-heading">
        <div>
          <h2>Catch the <em>love.</em></h2>
          <p className="catch-sub">Catch 50 hearts, kisses, and diamonds to unlock a little promise.</p>
        </div>
      </div>
      <div
        ref={boxRef}
        className={`catch-box${phase === "playing" ? " is-playing" : ""}`}
        onPointerMove={(e) => moveTo(e.clientX)}
        onPointerDown={(e) => moveTo(e.clientX)}
      >
        <div className="catch-pill">Caught: {caught} / {TARGET}</div>
        {items.map((item) => (
          <div
            key={item.id}
            className={`catch-item is-${item.kind}`}
            ref={(el) => {
              if (el) itemEls.current.set(item.id, el);
              else itemEls.current.delete(item.id);
            }}
            style={{ transform: `translate3d(${item.x}px,${item.y}px,0)` }}
          >
            {item.kind === "heart" ? <Heart size={22} fill="currentColor" /> : item.kind === "kiss" ? <KissIcon tilt={(item.id % 5) * 4 - 8} /> : <DiamondIcon />}
          </div>
        ))}
        <div ref={basketRef} className="catch-basket" aria-hidden="true"><Heart size={16} fill="currentColor" /></div>
        {phase === "idle" && (
          <div className="catch-overlay">
            <button type="button" className="catch-btn" onClick={start}>Start Game</button>
          </div>
        )}
        {phase === "won" && (
          <div className="catch-overlay is-won" role="status">
            <div>
              <h3>You caught them all.</h3>
              <p>You won unlimited hugs, kisses, and my patience forever.</p>
              <button type="button" className="catch-btn" onClick={start}>Play Again</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
