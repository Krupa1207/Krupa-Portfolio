import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { HeroScene } from "./HeroScene";

const ROLES = [
  "Software Engineer",
  "AI Developer",
  "Data Analyst",
  "Legal Technologist",
  "UI/UX Designer",
];

export function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setI((previous) => (previous + 1) % ROLES.length);
    }, 2400);

    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative isolate min-h-[100svh] w-full overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 aurora-bg opacity-70" />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(oklch(1_0_0/0.04)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_40%,transparent_100%)]"
      />

      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--neon-cyan)]/80 to-transparent"
        style={{ animation: "scan 7s linear infinite" }}
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-start justify-center px-6 pt-28 md:px-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="max-w-5xl font-display text-[clamp(3rem,10vw,8rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-balance"
        >
          <span className="gradient-text">Building the interface</span>
          <br />
          <span className="text-foreground/95">between </span>
          <span className="italic text-foreground/60">code</span>
          <span className="text-foreground/95">, </span>
          <span className="italic text-foreground/60">law</span>
          <span className="text-foreground/95"> &amp; </span>
          <span className="italic text-foreground/60">intelligence</span>
          <span className="text-foreground/95">.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm text-muted-foreground"
        >
          <span className="text-foreground/70">Currently:</span>

          <div className="relative h-6 min-w-[240px] overflow-hidden">
            {ROLES.map((role, index) => (
              <motion.span
                key={role}
                className="absolute left-0 top-0 whitespace-nowrap"
                animate={{
                  y:
                    index === i
                      ? 0
                      : index === (i - 1 + ROLES.length) % ROLES.length
                        ? -24
                        : 24,
                  opacity: index === i ? 1 : 0,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="rounded-md border border-[color:var(--neon-blue)]/25 bg-[color:var(--neon-blue)]/10 px-2 py-0.5 text-[color:var(--neon-cyan)]">
                  {role}
                </span>
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#work"
            data-cursor="hover"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:shadow-[0_20px_60px_-10px_oklch(0.72_0.19_255/0.6)]"
          >
            <span>Explore the work</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <a
          href="/KrupaDulobo_NY.pdf"
          download="Krupa-Dulobo-Resume.pdf"
          data-cursor="hover"
          className="neon-border inline-flex items-center gap-2 rounded-full bg-white/[0.03] px-6 py-3 text-sm font-medium backdrop-blur-md transition hover:bg-white/[0.06]">
            <Download className="h-4 w-4" />
            <span>Download résumé</span>
            </a>
        </motion.div>
      </div>
    </section>
  );
}