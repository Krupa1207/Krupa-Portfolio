import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const PROJECTS = [
  {
    tag: "Data Analytics · BI",
    title: "Retail Sales Performance Dashboard",
    desc: "Analyzed 500K+ retail transactions with Python and SQL, then built a drill-down dashboard for sales and finance insights.",
    stack: ["Python", "SQL", "Power BI", "R"],
    year: "2026",
    github: "https://github.com/Krupa1207/retail-sales-dashboard",
    live: "#",
    tint: "linear-gradient(135deg, oklch(0.35 0.15 285), oklch(0.25 0.15 255))",
    long: "Analyzed 500K+ retail transactions using Python and SQL, automated a cleaning pipeline that reduced preparation time by 50%, and built a Power BI drill-down dashboard by region, product, and time. Applied R-based trend decomposition to surface actionable insights for sales and finance stakeholders.",
    metrics: [
      ["Transactions", "500K+"],
      ["Prep time", "-50%"],
      ["Focus", "Sales BI"],
    ],
  },
  {
    tag: "Machine Learning · Healthcare",
    title: "Breast Cancer Classification",
    desc: "Built SVM and Logistic Regression models on validated medical records with PCA and SHAP for interpretable analysis.",
    stack: ["Python", "SVM", "Logistic Regression", "SHAP"],
    year: "2026",
    github: "https://github.com/Krupa1207/breast-cancer-classification",
    live: "#",
    tint: "linear-gradient(135deg, oklch(0.32 0.14 160), oklch(0.22 0.12 200))",
    long: "Built SVM and Logistic Regression classification models on 569 validated medical records, achieving 97% accuracy. Applied PCA to reduce dimensionality by 40% and used SHAP analysis to explain feature importance for non-technical decision makers.",
    metrics: [
      ["Accuracy", "97%"],
      ["Records", "569"],
      ["Dimensionality", "-40%"],
    ],
  },
  {
    tag: "Predictive Modeling · Research",
    title: "Radiation Data Analysis",
    desc: "Processed 92,000+ records and benchmarked Random Forest and XGBoost models for radiation predictive modeling.",
    stack: ["Python", "Pandas", "Random Forest", "XGBoost"],
    year: "2026",
    github: "https://github.com/Krupa1207/radiation-data-analysis",
    live: "#",
    tint: "linear-gradient(135deg, oklch(0.3 0.18 305), oklch(0.22 0.15 340))",
    long: "Engineered an end-to-end Python and Pandas pipeline processing 92,000+ records, including data cleaning, format standardization, ETL import, feature extraction, and transformation workflows. Benchmarked Random Forest and XGBoost classification models and documented results for technical and non-technical audiences.",
    metrics: [
      ["Records", "92K+"],
      ["Prep time", "-40%"],
      ["Models", "RF · XGB"],
    ],
  },
  {
    tag: "FP&A · Executive Analytics",
    title: "Financial Analytics Platform",
    desc: "Combined Excel, SQL, Python, and Tableau to analyze performance, automate reporting, forecast revenue, and visualize KPIs.",
    stack: ["Excel", "SQL", "Python", "Tableau"],
    year: "2026",
    github: "https://github.com/Krupa1207/financial-analytics-platform",
    live: "#",
    tint: "linear-gradient(135deg, oklch(0.3 0.15 220), oklch(0.2 0.14 260))",
    long: "Developed an end-to-end financial analytics platform integrating Excel, SQL, Python, and Tableau to analyze financial performance, automate monthly KPI reporting, forecast revenue, and visualize executive metrics. Built budget vs. actual models, variance analysis, regional performance views, customer insights, and forecast accuracy checks using MAE and RMSE.",
    metrics: [
      ["Reporting", "Automated"],
      ["Forecasting", "MAE/RMSE"],
      ["Dashboards", "Executive"],
    ],
  },
];

type Project = (typeof PROJECTS)[number];

function Card({ p, idx, onOpen }: { p: Project; idx: number; onOpen: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;

    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;

    el.style.setProperty("--rx", `${-py * 6}deg`);
    el.style.setProperty("--ry", `${px * 8}deg`);
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;

    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: (idx % 2) * 0.1 }}
      className="group relative"
    >
      <motion.div
        layoutId={`case-${p.title}`}
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Open project: ${p.title}`}
        data-cursor="hover"
        className="glass relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-3xl transition-transform duration-300 [transform:perspective(1200px)_rotateX(var(--rx,0))_rotateY(var(--ry,0))] focus-visible:ring-2 focus-visible:ring-[color:var(--neon-cyan)]/70 focus-visible:outline-none"
        style={{ background: p.tint }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(400px circle at var(--mx,50%) var(--my,50%), oklch(1 0 0 / 0.12), transparent 60%)",
          }}
        />

        <div
          aria-hidden
          className="absolute inset-0 [background-image:linear-gradient(oklch(1_0_0/0.06)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.06)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]"
        />

        <div className="absolute right-4 top-4 rounded-xl border border-white/15 bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/80 backdrop-blur-md sm:right-6 sm:top-6">
          {p.year}
        </div>

        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
          <div className="min-w-0">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/60">
              {p.tag}
            </div>

            <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl md:text-4xl">
              {p.title}
            </h3>
          </div>

          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition group-hover:bg-white/20">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>
      </motion.div>

      <div className="mt-5 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <p className="max-w-md text-sm text-muted-foreground">{p.desc}</p>

        <div className="flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function CaseModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const titleId = `case-title-${p.title.replace(/\W+/g, "-")}`;
  const descId = `case-desc-${p.title.replace(/\W+/g, "-")}`;

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusables = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
    >
      <motion.div
        className="absolute inset-0 bg-background/70 backdrop-blur-xl"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        aria-hidden="true"
      />

      <motion.div
        ref={panelRef}
        layoutId={`case-${p.title}`}
        className="glass-strong relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
        style={{ background: p.tint }}
        transition={{ type: "spring", stiffness: 240, damping: 28 }}
      >
        <div
          aria-hidden
          className="absolute inset-0 [background-image:linear-gradient(oklch(1_0_0/0.06)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.06)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]"
        />

        <button
          ref={closeBtnRef}
          onClick={onClose}
          aria-label={`Close ${p.title} project`}
          data-cursor="hover"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:bg-black/60 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
        >
          <X className="h-4 w-4" />
        </button>

        <motion.div
          className="relative flex-1 overflow-y-auto p-6 text-white sm:p-10"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ delay: 0.15, duration: 0.35 }}
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/60">
            {p.tag} · {p.year}
          </div>

          <h2 id={titleId} className="mt-3 font-display text-4xl font-semibold sm:text-6xl">
            {p.title}
          </h2>

          <p id={descId} className="mt-6 max-w-2xl text-base text-white/80 sm:text-lg">
            {p.long}
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3 border-y border-white/15 py-6">
            {p.metrics.map(([k, v]) => (
              <div key={k}>
                <div className="font-mono text-[9px] uppercase tracking-widest text-white/60 sm:text-[10px]">
                  {k}
                </div>

                <div className="mt-1 font-display text-xl font-semibold sm:text-3xl">
                  {v}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] text-white/90"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
            >
              <ArrowUpRight className="h-4 w-4" />
              Visit live
            </a>

            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
            >
              <Github className="h-4 w-4" />
              Source
            </a>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--neon-cyan)]">
              03 — Featured Projects
            </div>

            <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Practical projects across{" "}
              <span className="italic">data, AI, finance, and analytics</span>.
            </h2>
          </div>

          <a
            href="https://github.com/YOUR-USERNAME"
            target="_blank"
            rel="noreferrer"
            data-cursor="hover"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            View GitHub portfolio
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-14 grid gap-14 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Card key={p.title} p={p} idx={i} onOpen={() => setActive(p)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <CaseModal p={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}