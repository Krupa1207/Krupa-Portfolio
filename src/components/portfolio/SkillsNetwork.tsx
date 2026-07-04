import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { AmbientLights } from "./AmbientLights";

const NODES = [
  // Core center
  { id: "python", label: "Python", cat: "languages", x: 33, y: 42 },
  { id: "sql", label: "SQL", cat: "languages", x: 45, y: 32 },
  { id: "excel", label: "Excel", cat: "bi", x: 51, y: 55 },
  { id: "gpt", label: "GPT-4", cat: "ai", x: 62, y: 58 },

  // Upper left / data
  { id: "pandas", label: "Pandas", cat: "data", x: 20, y: 48 },
  { id: "postgres", label: "PostgreSQL", cat: "data", x: 58, y: 24 },
  { id: "mysql", label: "MySQL", cat: "data", x: 70, y: 34 },
  { id: "mongodb", label: "MongoDB", cat: "data", x: 78, y: 22 },

  // BI / reporting
  { id: "tableau", label: "Tableau", cat: "bi", x: 66, y: 45 },
  { id: "powerbi", label: "Power BI", cat: "bi", x: 76, y: 54 },
  { id: "reporting", label: "Financial Reporting", cat: "finance", x: 78, y: 72 },

  // ML arc
  { id: "rf", label: "Random Forest", cat: "ml", x: 39, y: 60 },
  { id: "xgb", label: "XGBoost", cat: "ml", x: 27, y: 68 },
  { id: "svm", label: "SVM", cat: "ml", x: 43, y: 78 },
  { id: "tensorflow", label: "TensorFlow", cat: "ml", x: 13, y: 62 },
  { id: "pytorch", label: "PyTorch", cat: "ml", x: 18, y: 78 },

  // AI / legal bridge
  { id: "bert", label: "BERT", cat: "ai", x: 59, y: 78 },
  { id: "langchain", label: "LangChain", cat: "ai", x: 72, y: 82 },
  { id: "legalresearch", label: "Legal Research", cat: "law", x: 87, y: 34 },
  { id: "contract", label: "Contract Analysis", cat: "law", x: 88, y: 47 },
  { id: "ediscovery", label: "eDiscovery", cat: "law", x: 86, y: 60 },
  { id: "compliance", label: "Compliance", cat: "law", x: 82, y: 66 },
  { id: "gdpr", label: "GDPR", cat: "law", x: 88, y: 76 },
  { id: "aiact", label: "EU AI Act", cat: "law", x: 76, y: 88 },

  // Finance arc
  { id: "tax", label: "Tax Analysis", cat: "finance", x: 47, y: 88 },
  { id: "indirecttax", label: "Indirect Tax", cat: "finance", x: 35, y: 92 },
  { id: "financial", label: "Financial Analysis", cat: "finance", x: 63, y: 90 },
  { id: "variance", label: "Variance Analysis", cat: "finance", x: 54, y: 96 },

  // Tools base
  { id: "docker", label: "Docker", cat: "tools", x: 24, y: 88 },
  { id: "github", label: "Git/GitHub", cat: "tools", x: 32, y: 84 },

  // Extra language
  { id: "r", label: "R", cat: "languages", x: 40, y: 22 },
];

const EDGES: [string, string][] = [
  ["python", "pandas"],
  ["python", "rf"],
  ["python", "xgb"],
  ["python", "pytorch"],
  ["sql", "postgres"],
  ["sql", "mysql"],
  ["sql", "tableau"],
  ["sql", "powerbi"],
  ["r", "powerbi"],
  ["r", "excel"],
  ["pandas", "excel"],
  ["postgres", "mongodb"],
  ["tableau", "excel"],
  ["powerbi", "excel"],
  ["rf", "xgb"],
  ["svm", "rf"],
  ["pytorch", "tensorflow"],
  ["langchain", "gpt"],
  ["gpt", "bert"],
  ["bert", "python"],
  ["docker", "github"],
  ["github", "python"],
  ["docker", "postgres"],
  ["langchain", "python"],

  ["sql", "tax"],
  ["excel", "financial"],
  ["excel", "variance"],
  ["powerbi", "reporting"],
  ["tableau", "financial"],
  ["python", "financial"],
  ["python", "compliance"],
  ["gpt", "legalresearch"],
  ["bert", "contract"],
  ["langchain", "compliance"],
  ["legalresearch", "contract"],
  ["contract", "ediscovery"],
  ["ediscovery", "compliance"],
  ["compliance", "gdpr"],
  ["gdpr", "aiact"],
  ["financial", "reporting"],
  ["tax", "indirecttax"],
  ["tax", "financial"],
  ["variance", "financial"],
];

const CAT_COLORS: Record<string, string> = {
  languages: "var(--neon-blue)",
  data: "var(--neon-purple)",
  bi: "var(--neon-cyan)",
  ml: "var(--neon-emerald)",
  ai: "#f0abfc",
  tools: "#fde68a",
  law: "#c084fc",
  finance: "#fb923c",
};

const CATS = [
  ["languages", "Languages"],
  ["data", "Data"],
  ["bi", "BI / Reporting"],
  ["ml", "Machine Learning"],
  ["ai", "Generative AI"],
  ["tools", "Tools"],
  ["law", "Legal Tech"],
  ["finance", "Tax & Finance"],
];

export function SkillsNetwork() {
  const [active, setActive] = useState<string | null>(null);
  const byId = useMemo(() => Object.fromEntries(NODES.map((n) => [n.id, n])), []);

  const isConnected = (id: string) => {
    if (!active) return false;
    return EDGES.some(([a, b]) => (a === active && b === id) || (b === active && a === id));
  };

  return (
    <section id="skills" className="relative py-32 md:py-48">
      <AmbientLights variant="cyan" density="high" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--neon-cyan)]">
              02 — Capability graph
            </div>

            <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Skills connected across data, AI, law, tax, and finance.
            </h2>
          </div>

          <div className="flex max-w-xl flex-wrap gap-2">
            {CATS.map(([id, label]) => (
              <span
                key={id}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-mono text-white/80 backdrop-blur"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: CAT_COLORS[id] }}
                />
                {label}
              </span>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glass relative mt-12 aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/10 bg-black/30 p-4 shadow-2xl"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(34,211,238,0.18),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(168,85,247,0.16),transparent_35%)]" />

          <motion.div
            className="absolute inset-0"
            animate={{ y: [0, -8, 0], x: [0, 5, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg viewBox="-5 -5 110 110" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
              <defs>
                <filter id="nodeGlow">
                  <feGaussianBlur stdDeviation="1.8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(34,211,238,0.15)" />
                  <stop offset="50%" stopColor="rgba(168,85,247,0.45)" />
                  <stop offset="100%" stopColor="rgba(251,146,60,0.2)" />
                </linearGradient>
              </defs>

              {EDGES.map(([a, b], i) => {
                const na = byId[a];
                const nb = byId[b];
                const hot = active && (active === a || active === b);

                return (
                  <motion.line
                    key={i}
                    x1={na.x}
                    y1={na.y}
                    x2={nb.x}
                    y2={nb.y}
                    stroke={hot ? "rgba(255,255,255,0.8)" : "url(#lineGradient)"}
                    strokeWidth={hot ? 0.26 : 0.08}
                    vectorEffect="non-scaling-stroke"
                    initial={false}
                    animate={{
                      opacity: hot ? 1 : active ? 0.08 : 0.35,
                    }}
                    transition={{ duration: 0.25 }}
                  />
                );
              })}

              {NODES.map((n, index) => {
                const isActive = active === n.id;
                const connected = isConnected(n.id);
                const dimmed = active && !isActive && !connected;
                const color = CAT_COLORS[n.cat];

                return (
                  <motion.g
                    key={n.id}
                    onMouseEnter={() => setActive(n.id)}
                    onMouseLeave={() => setActive(null)}
                    style={{ cursor: "pointer" }}
                    animate={{
                      x: [0, Math.sin(index) * 0.8, 0],
                      y: [0, Math.cos(index) * 0.8, 0],
                      opacity: dimmed ? 0.25 : 1,
                    }}
                    transition={{
                      duration: 4 + (index % 5),
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={isActive ? 4.4 : connected ? 3.6 : 2.8}
                      fill={color}
                      opacity={isActive || connected ? 0.25 : 0.12}
                      filter="url(#nodeGlow)"
                    />

                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={isActive ? 2 : connected ? 1.6 : 1.25}
                      fill={color}
                      opacity={0.95}
                    />

                    <text
                      x={n.x}
                      y={n.y - 3.4}
                      textAnchor="middle"
                      fontSize={isActive ? "1.9" : "1.55"}
                      fill={isActive || connected ? "white" : "rgba(226,232,240,0.78)"}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontWeight={isActive ? 700 : 500}
                      style={{
                        pointerEvents: "none",
                        transition: "fill .2s ease",
                        textShadow: isActive
                          ? "0 0 12px rgba(255,255,255,0.9)"
                          : "0 0 8px rgba(0,0,0,0.8)",
                      }}
                    >
                      {n.label}
                    </text>
                  </motion.g>
                );
              })}
            </svg>
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 max-w-2xl text-sm text-muted-foreground"
        >
          Hover a node to explore how my expertise connects data analytics, machine learning,
          AI, legal technology, tax, finance, and business intelligence.
        </motion.p>
      </div>
    </section>
  );
}