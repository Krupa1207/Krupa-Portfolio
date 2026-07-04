import { useEffect, useState } from "react";
import { Command } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";


const links = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`flex items-center gap-2 rounded-full px-2 py-2 transition-all duration-500 ${
          scrolled ? "glass-strong" : "glass"
        }`}
      >
        <a
          href="#top"
          className="ml-2 flex items-center gap-2 pr-3 text-sm font-semibold tracking-tight"
          data-cursor="hover"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[color:var(--neon-blue)] via-[color:var(--neon-purple)] to-[color:var(--neon-cyan)] text-[10px] font-bold text-background">
            KD
          </span>
          <span className="hidden sm:inline">Krupa Dulobo</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              data-cursor="hover"
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="ml-1 flex items-center gap-1.5">
          <button
            onClick={onOpenPalette}
            data-cursor="hover"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground transition hover:border-[color:var(--neon-blue)]/40 hover:text-foreground"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5" />
            <kbd className="hidden font-mono text-[10px] sm:inline">⌘K</kbd>
          </button>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}