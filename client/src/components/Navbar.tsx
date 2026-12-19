import { Heart } from "lucide-react";
import { Link } from "wouter";

type NavbarProps = { home?: boolean };

const sections = [
  { hash: "#letter", label: "the letter" },
  { hash: "#memories", label: "memories" },
  { hash: "#surprise", label: "surprise" },
];

export default function Navbar({ home = false }: NavbarProps) {
  return (
    <nav className="top-nav">
      <Link className="stamp" href="/" aria-label="Back to home"><Heart size={12} fill="currentColor" /> <span>for fasiha, always</span></Link>
      <div className="nav-links">
        {sections.map((s) => home
          ? <a key={s.hash} href={s.hash}>{s.label}</a>
          : <a key={s.hash} href={`/${s.hash}`}>{s.label}</a>)}
        <Link href="/feelings">feelings</Link>
        <Link href="/moments">moments</Link>
      </div>
      <a className="nav-note" href={home ? "#surprise" : "/#surprise"}>20.12 <span>/</span> made with love</a>
    </nav>
  );
}
