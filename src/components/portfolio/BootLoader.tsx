import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function BootLoader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n = Math.min(100, n + Math.random() * 18 + 6);
      setPct(Math.floor(n));
      if (n >= 100) {
        clearInterval(id);
        setTimeout(() => setDone(true), 400);
      }
    }, 140);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[200] grid place-items-center bg-background"
        >
          <div aria-hidden className="absolute inset-0 aurora-bg opacity-40" />
          <div className="relative w-[min(90vw,440px)] px-8">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--neon-cyan)]" />
              Initializing runtime
            </div>
            <div className="mt-6 font-display text-4xl font-semibold tracking-tight">
              <span className="gradient-text">Alex Kaine</span>
            </div>
            <div className="mt-8 h-px w-full overflow-hidden bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ ease: "linear", duration: 0.15 }}
                className="h-full bg-gradient-to-r from-[color:var(--neon-blue)] via-[color:var(--neon-cyan)] to-[color:var(--neon-purple)]"
              />
            </div>
            <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <span>compiling shaders · loading assets</span>
              <span>{pct.toString().padStart(3, "0")}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}