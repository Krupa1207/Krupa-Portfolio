import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useState } from "react";

export function Mascot() {
  const [happy, setHappy] = useState(false);
  const arm = useAnimationControls();

  useEffect(() => {
    if (happy) {
      arm.start({ rotate: [0, 35, -15, 35, 0], transition: { duration: 1.1, ease: "easeInOut" } });
      const t = setTimeout(() => setHappy(false), 1600);
      return () => clearTimeout(t);
    }
  }, [happy, arm]);

  const trigger = () => setHappy(true);

  return (
    <div className="pointer-events-none relative mx-auto mt-20 flex h-56 w-full max-w-xs items-end justify-center">
      <motion.div
        className="absolute bottom-2 h-3 w-24 rounded-full bg-black/40 blur-md"
        animate={{ scaleX: [1, 0.75, 1], opacity: [0.5, 0.35, 0.5] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.button
        type="button"
        aria-label={happy ? "Mascot is smiling back" : "Say hi to the mascot"}
        onHoverStart={trigger}
        onTapStart={trigger}
        onFocus={trigger}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="pointer-events-auto relative cursor-pointer rounded-full bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--neon-cyan)]/60"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="140" height="160" viewBox="0 0 140 160" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="mascotBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.82 0.16 200)" />
              <stop offset="50%" stopColor="oklch(0.7 0.22 255)" />
              <stop offset="100%" stopColor="oklch(0.65 0.27 305)" />
            </linearGradient>
            <radialGradient id="mascotGlow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="oklch(0.7 0.22 255 / 0.6)" />
              <stop offset="100%" stopColor="oklch(0.7 0.22 255 / 0)" />
            </radialGradient>
          </defs>

          <ellipse cx="70" cy="130" rx="55" ry="18" fill="url(#mascotGlow)" />

          <g>
            <path
              d="M35 70 C35 40, 105 40, 105 70 L105 100 C105 118, 88 128, 70 128 C52 128, 35 118, 35 100 Z"
              fill="url(#mascotBody)"
              stroke="oklch(1 0 0 / 0.4)"
              strokeWidth="1.5"
            />
            <line x1="70" y1="42" x2="70" y2="24" stroke="oklch(0.82 0.16 200)" strokeWidth="2" />
            <motion.circle
              cx="70"
              cy="22"
              r="4"
              fill="oklch(0.82 0.16 200)"
              animate={{
                opacity: happy ? [1, 1, 1] : [1, 0.4, 1],
                scale: happy ? [1, 1.6, 1.2] : [1, 1.2, 1],
              }}
              transition={{ duration: happy ? 0.8 : 1.2, repeat: happy ? 0 : Infinity }}
            />

            {/* eyes — squint into happy arcs when smiling */}
            <motion.g
              animate={
                happy
                  ? { scaleY: 0.35 }
                  : { scaleY: [1, 1, 0.1, 1, 1] }
              }
              transition={
                happy
                  ? { duration: 0.35 }
                  : { duration: 3.5, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }
              }
              style={{ transformOrigin: "70px 78px" }}
            >
              <ellipse cx="56" cy="78" rx="6" ry="8" fill="#0a0a15" />
              <ellipse cx="84" cy="78" rx="6" ry="8" fill="#0a0a15" />
              <circle cx="58" cy="76" r="2" fill="white" />
              <circle cx="86" cy="76" r="2" fill="white" />
            </motion.g>

            {/* mouth morphs from neutral smile → wide smile */}
            <motion.path
              initial={false}
              animate={{
                d: happy
                  ? "M54 96 Q70 116 86 96"
                  : "M60 98 Q70 106 80 98",
              }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              stroke="#0a0a15"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill={happy ? "oklch(0.55 0.2 20 / 0.35)" : "none"}
            />

            {/* cheeks brighten when smiling */}
            <motion.circle
              cx="48" cy="94" r="4"
              animate={{ opacity: happy ? 1 : 0.5, r: happy ? 5.5 : 4 }}
              fill="oklch(0.75 0.19 20 / 0.7)"
            />
            <motion.circle
              cx="92" cy="94" r="4"
              animate={{ opacity: happy ? 1 : 0.5, r: happy ? 5.5 : 4 }}
              fill="oklch(0.75 0.19 20 / 0.7)"
            />
          </g>

          <motion.g
            style={{ transformOrigin: "105px 88px" }}
            animate={happy ? arm : { rotate: [0, 25, -10, 25, 0] }}
            transition={happy ? undefined : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M104 88 C120 82, 128 70, 124 58"
              stroke="url(#mascotBody)"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="124" cy="56" r="7" fill="url(#mascotBody)" stroke="oklch(1 0 0 / 0.4)" strokeWidth="1" />
          </motion.g>

          <path
            d="M36 88 C24 92, 20 102, 24 112"
            stroke="url(#mascotBody)"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="24" cy="112" r="6" fill="url(#mascotBody)" stroke="oklch(1 0 0 / 0.4)" strokeWidth="1" />
        </svg>
      </motion.button>

      <motion.div
        className="absolute -top-2 right-0 rounded-2xl rounded-br-none border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-muted-foreground backdrop-blur"
        animate={{ opacity: happy ? 1 : 0.75, y: happy ? -4 : 0 }}
      >
        {happy ? "hi there! 😊" : "thanks for scrolling ✨"}
      </motion.div>
    </div>
  );
}
