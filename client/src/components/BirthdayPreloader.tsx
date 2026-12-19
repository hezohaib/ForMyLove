import { useEffect, useState } from "react";

const RELEASE_AT = new Date("2026-12-20T00:00:00+05:00").getTime();
const SEEN_KEY = "birthday_preloader_seen";
const BALLOON_PHRASES = [
  "HAPPY BIRTHDAY FASIHA ",
  "HAPPY BIRTHDAY LOVE ",
  "HAPPY BIRTHDAY CUTIEPIE ",
];

const BALLOONS = [
  { left: 6, color: "#5a1625", size: 1, dur: 19, delay: -4, sway: 6.2, tilt: -8 },
  { left: 19, color: "#c98a96", size: 0.72, dur: 24, delay: -15, sway: 7.5, tilt: 6 },
  { left: 31, color: "#9e4b5b", size: 0.9, dur: 21, delay: -9, sway: 5.6, tilt: -4 },
  { left: 51, color: "#c98a96", size: 0.62, dur: 26, delay: -20, sway: 8, tilt: 9 },
  { left: 68, color: "#9e4b5b", size: 0.95, dur: 20, delay: -12, sway: 6.8, tilt: 5 },
  { left: 81, color: "#5a1625", size: 0.8, dur: 23, delay: -2, sway: 7.2, tilt: -6 },
  { left: 92, color: "#c98a96", size: 0.7, dur: 22, delay: -17, sway: 5.9, tilt: 8 },
];

function Balloon({ color, index }: { color: string; index: number }) {
  const id = `bp-clip-${index}`;
  const text = BALLOON_PHRASES[index % BALLOON_PHRASES.length];
  return (
    <svg viewBox="0 0 120 230" width="100%" height="100%" aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <ellipse cx="60" cy="56" rx="44" ry="52" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 13 }).map((_, row) => (
          <text
            key={row}
            x={row % 2 === 0 ? -10 : -46}
            y={12 + row * 9}
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontStyle="italic"
            fontWeight={600}
            fontSize="10.5"
            letterSpacing="0.6"
            fill={color}
          >
            {text.repeat(4)}
          </text>
        ))}
      </g>
      <ellipse cx="43" cy="34" rx="13" ry="17" fill="#fbf8f4" opacity="0.16" transform="rotate(-22 43 34)" />
      <path d="M54 108 L66 108 L60 117 Z" fill={color} />
      <path
        d="M60 117 C 50 140, 70 158, 59 180 C 52 194, 64 204, 60 220"
        fill="none"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.65"
        className="bp-string"
      />
    </svg>
  );
}

function shouldShow() {
  try {
    if (new URLSearchParams(window.location.search).get("preview") === "birthday") return { show: true, preview: true };
    if (Date.now() < RELEASE_AT) return { show: false, preview: false };
    if (sessionStorage.getItem(SEEN_KEY)) return { show: false, preview: false };
    return { show: true, preview: false };
  } catch {
    return { show: Date.now() >= RELEASE_AT, preview: false };
  }
}

export default function BirthdayPreloader() {
  const [mounted, setMounted] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const { show, preview } = shouldShow();
    if (!show) return;
    if (!preview) {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        // storage blocked: still show once this page load
      }
    }
    setMounted(true);
    // 1s fade-in + 10s hold + 0.9s fade-out
    const leaveTimer = window.setTimeout(() => setLeaving(true), 11000);
    const unmountTimer = window.setTimeout(() => setMounted(false), 11900);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  const dismiss = () => {
    setLeaving(true);
    window.setTimeout(() => setMounted(false), 900);
  };

  return (
    <div
      className={`bp-overlay ${leaving ? "is-leaving" : ""}`}
      role="dialog"
      aria-label="Birthday surprise"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#fbf8f4",
        overflow: "hidden",
        transition: "opacity 0.9s ease",
        opacity: leaving ? 0 : 1,
        pointerEvents: leaving ? "none" : "auto",
      }}
    >
      <style>{`
        .bp-overlay { animation: bp-glow 8s ease-in-out infinite alternate; }
        .bp-overlay::before {
          content: ''; position: absolute; inset: 0; pointer-events: none;
          background: radial-gradient(circle at 50% 42%, rgba(107,21,42,0.16) 0%, rgba(107,21,42,0.06) 38%, transparent 70%);
        }
        .bp-balloon { position: absolute; bottom: -260px; animation: bp-rise linear infinite; will-change: transform; }
        .bp-balloon-inner { width: 100%; height: 100%; transform-origin: 50% 20%; animation: bp-sway ease-in-out infinite alternate; }
        .bp-string { transform-box: fill-box; transform-origin: 50% 0%; animation: bp-string-sway 3.4s ease-in-out infinite alternate; }
        .bp-copy { animation: bp-fade-in 1s ease both; }
        .bp-eyebrow { animation: bp-fade-in 1s ease .15s both; }
        .bp-maroon { animation: bp-fade-in 1.1s ease .35s both; }
        .bp-enter { animation: bp-fade-in 1s ease .7s both; }
        .bp-enter:hover { background: rgba(107,21,42,0.08) !important; color: #4e0f1f; }
        @keyframes bp-fade-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes bp-rise {
          0% { transform: translate3d(0, 0, 0); }
          25% { transform: translate3d(14px, -38vh, 0); }
          50% { transform: translate3d(-12px, -76vh, 0); }
          75% { transform: translate3d(12px, -114vh, 0); }
          100% { transform: translate3d(-6px, -152vh, 0); }
        }
        @keyframes bp-sway { from { transform: rotate(-4deg); } to { transform: rotate(4deg); } }
        @keyframes bp-string-sway { from { transform: rotate(-7deg); } to { transform: rotate(7deg); } }
        @keyframes bp-glow { from { box-shadow: inset 0 0 120px rgba(107,21,42,0.06); } to { box-shadow: inset 0 0 180px rgba(107,21,42,0.14); } }
        @media (prefers-reduced-motion: reduce) { .bp-balloon, .bp-balloon-inner, .bp-string { animation: none; } }
      `}</style>

      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {BALLOONS.map((b, i) => (
          <div
            key={i}
            className="bp-balloon"
            style={{
              left: `${b.left}%`,
              width: `${120 * b.size}px`,
              height: `${230 * b.size}px`,
              marginLeft: `${-60 * b.size}px`,
              animationDuration: `${b.dur}s`,
              animationDelay: `${b.delay}s`,
              opacity: 0.9,
            }}
          >
            <div className="bp-balloon-inner" style={{ animationDuration: `${b.sway}s`, transform: `rotate(${b.tilt}deg)` }}>
              <Balloon color={b.color} index={i} />
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 24px",
        }}
      >
        <p
          className="bp-eyebrow"
          style={{
            margin: "0 0 18px",
            fontFamily: "var(--sans)",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#6e615e",
          }}
        >
          20 . 12 . 2026
        </p>
        <h1
          className="bp-copy"
          style={{
            margin: 0,
            fontFamily: "var(--serif)",
            fontWeight: 500,
            fontSize: "clamp(2.2rem, 6vw, 4.2rem)",
            lineHeight: 1.08,
            letterSpacing: "-0.045em",
            color: "#261e1d",
            maxWidth: "16ch",
          }}
        >
          Finally, the wait is over.
        </h1>
        <p
          className="bp-maroon"
          style={{
            margin: "18px 0 0",
            maxWidth: "20ch",
            fontFamily: "var(--serif)",
            fontStyle: "italic",
            fontSize: "clamp(1.4rem, 3.4vw, 2.2rem)",
            lineHeight: 1.3,
            color: "#6b152a",
            letterSpacing: "-0.01em",
          }}
        >
          Happy Birthday, my most beloved girl.
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="bp-enter"
          style={{
            marginTop: "32px",
            padding: "12px 36px",
            borderRadius: "999px",
            border: "1px solid rgba(107,21,42,0.45)",
            background: "rgba(251,248,244,0.55)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            color: "#6b152a",
            fontFamily: "var(--sans)",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "background 0.25s ease",
          }}
        >
          Enter
        </button>
      </div>
    </div>
  );
}
