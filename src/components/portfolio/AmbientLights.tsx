import { motion } from "framer-motion";

interface Props {
  variant?: "cyan" | "violet" | "emerald" | "mixed";
  density?: "low" | "medium" | "high";
}

const PALETTES: Record<NonNullable<Props["variant"]>, string[]> = {
  cyan: ["oklch(0.82 0.16 200 / 0.35)", "oklch(0.7 0.18 220 / 0.28)"],
  violet: ["oklch(0.7 0.22 300 / 0.35)", "oklch(0.65 0.25 270 / 0.28)"],
  emerald: ["oklch(0.78 0.18 155 / 0.32)", "oklch(0.7 0.16 190 / 0.25)"],
  mixed: ["oklch(0.82 0.16 200 / 0.32)", "oklch(0.7 0.22 300 / 0.3)", "oklch(0.78 0.18 155 / 0.28)"],
};

const STAR_COUNT = { low: 18, medium: 32, high: 50 } as const;

export function AmbientLights({ variant = "mixed", density = "medium" }: Props) {
  const palette = PALETTES[variant];
  const stars = Array.from({ length: STAR_COUNT[density] });

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Soft glowing orbs */}
      {palette.map((color, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: 420 - i * 60,
            height: 420 - i * 60,
            background: `radial-gradient(circle, ${color} 0%, transparent 65%)`,
            left: `${15 + i * 30}%`,
            top: `${10 + i * 25}%`,
          }}
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 18 + i * 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Twinkling stars */}
      {stars.map((_, i) => {
        const size = Math.random() * 2 + 1;
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: size,
              height: size,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: `0 0 ${size * 3}px oklch(0.9 0.05 250 / 0.9)`,
            }}
            animate={{ opacity: [0.15, 0.9, 0.15], scale: [0.8, 1.4, 0.8] }}
            transition={{
              duration: 2 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Falling light streaks */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.span
          key={`s-${i}`}
          className="absolute h-24 w-px"
          style={{
            left: `${10 + i * 15}%`,
            top: "-10%",
            background: `linear-gradient(to bottom, transparent, ${palette[i % palette.length]}, transparent)`,
          }}
          animate={{ y: ["0vh", "120vh"], opacity: [0, 1, 0] }}
          transition={{
            duration: 6 + i * 1.5,
            repeat: Infinity,
            delay: i * 1.8,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}