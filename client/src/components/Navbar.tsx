import { useState, type MouseEvent as ReactMouseEvent } from "react";
import { Heart, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

const sections = [
  { hash: "#letter", label: "the letter" },
  { hash: "#memories", label: "memories" },
  { hash: "#surprise", label: "surprise" },
];

export function scrollToSection(hash: string) {
  const el = document.querySelector(hash);
  if (!el) return false;
  const navHeight = document.querySelector(".top-nav")?.getBoundingClientRect().height ?? 0;
  const top = el.getBoundingClientRect().top + window.scrollY - navHeight - 16;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  return true;
}

export default function Navbar() {
  const [location, navigate] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const home = location === "/";

  const closeMenu = () => setMenuOpen(false);

  const onSection = (e: ReactMouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    closeMenu();
    if (scrollToSection(hash)) return;
    if (home) return;
    navigate("/");
    // wait for the Home page DOM to mount, then scroll once the section exists
    let tries = 0;
    const tick = () => {
      if (scrollToSection(hash) || ++tries > 40) return;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(() => requestAnimationFrame(tick));
  };

  return (
    <nav className={`top-nav${menuOpen ? " menu-open" : ""}`}>
      <Link
        className={`stamp${home ? " is-active" : ""}`}
        href="/"
        aria-label="Back to home"
        aria-current={home ? "page" : undefined}
        onClick={(e) => {
          closeMenu();
          if (!home) return;
          e.preventDefault();
          window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        }}
      >
        <Heart size={12} fill="currentColor" /> <span>for fasiha, always</span>
      </Link>
      <button
        type="button"
        className="nav-toggle"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        aria-controls="mobile-nav-menu"
        onClick={() => setMenuOpen((v) => !v)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      <div className={`nav-links${menuOpen ? " is-open" : ""}`} id="mobile-nav-menu">
        {sections.map((s) => (
          <a key={s.hash} href={home ? s.hash : `/${s.hash}`} onClick={(e) => onSection(e, s.hash)}>
            {s.label}
          </a>
        ))}
        <Link
          href="/feelings"
          className={location === "/feelings" ? "is-active" : undefined}
          aria-current={location === "/feelings" ? "page" : undefined}
          onClick={closeMenu}
        >
          feelings
        </Link>
        <Link
          href="/moments"
          className={location === "/moments" ? "is-active" : undefined}
          aria-current={location === "/moments" ? "page" : undefined}
          onClick={closeMenu}
        >
          moments
        </Link>
      </div>
      <a className="nav-note" href={home ? "#surprise" : "/#surprise"} onClick={(e) => onSection(e, "#surprise")}>
        20.12 <span>/</span> made with love
      </a>
    </nav>
  );
}
