import { useEffect, useMemo, useState } from "react";
import { Search, ArrowRight } from "lucide-react";

interface Cmd {
  id: string;
  label: string;
  hint: string;
  action: () => void;
}

export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [q, setQ] = useState("");

  const commands: Cmd[] = useMemo(
    () => [
      { id: "hero", label: "Go to Hero", hint: "Top of page", action: () => scrollTo("top") },
      { id: "about", label: "About Me", hint: "Bio & philosophy", action: () => scrollTo("about") },
      { id: "skills", label: "Skills Network", hint: "Interactive graph", action: () => scrollTo("skills") },
      { id: "work", label: "Selected Work", hint: "Case studies", action: () => scrollTo("work") },
      { id: "experience", label: "Experience", hint: "Timeline", action: () => scrollTo("experience") },
      { id: "contact", label: "Get in touch", hint: "Email / socials", action: () => scrollTo("contact") },
      { id: "resume", label: "Download Resume", hint: "PDF", action: () => window.print() },
      { id: "github", label: "Open GitHub", hint: "External", action: () => window.open("https://github.com", "_blank") },
    ],
    [],
  );

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    onOpenChange(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  if (!open) return null;

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[15vh]"
      onClick={() => onOpenChange(false)}
    >
      <div className="absolute inset-0 bg-background/70 backdrop-blur-md" />
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-strong relative w-full max-w-xl overflow-hidden rounded-2xl animate-in fade-in-0 zoom-in-95"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search commands, sections, links…"
            className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2">
          {filtered.map((c) => (
            <li key={c.id}>
              <button
                onClick={c.action}
                className="group flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-white/5"
              >
                <div>
                  <div className="font-medium">{c.label}</div>
                  <div className="text-xs text-muted-foreground">{c.hint}</div>
                </div>
                <ArrowRight className="h-4 w-4 -translate-x-1 text-muted-foreground opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
              </button>
            </li>
          ))}
          {!filtered.length && (
            <li className="px-3 py-6 text-center text-sm text-muted-foreground">No results</li>
          )}
        </ul>
      </div>
    </div>
  );
}