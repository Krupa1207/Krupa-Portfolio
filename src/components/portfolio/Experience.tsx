import { motion } from "framer-motion";

const ITEMS = [
  { year: "2026", role: "Research Assistant – Radiation Data Analysis & Predictive Modeling", org: "New Jersey Institute of Technology", note: "Built Python ETL pipelines for 92,000+ records and benchmarked Random Forest and XGBoost models." },
  { year: "2025", role: "Research Assistant – Data & Qualitative Research", org: "Indiana University", note: "Improved reporting turnaround by 15% using Excel models, Pivot Tables, and structured research outputs." },
  { year: "2022–2024", role: "Data Analyst", org: "Alphabits", note: "Wrote 20+ SQL queries, improved reporting accuracy by 28%, and built Tableau KPI dashboards." },
  { year: "2025–2026", role: "M.S. Computer Science", org: "New Jersey Institute of Technology", note: "Coursework in data structures, algorithms, machine learning, big data, databases, R, and Python APIs." },
  { year: "2022–2024", role: "LPC MSc — Law, Business and Management", org: "The University of Law", note: "Built a legal and business foundation that supports compliance, analysis, and legal-tech work." },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--neon-cyan)]">
            03 — Timeline
          </div>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Data, research, and legal-tech experience.
          </h2>
        </div>

        <ol className="relative mt-16 border-l border-white/10 pl-8 md:pl-12">
          {ITEMS.map((it, i) => (
            <motion.li
              key={it.year + it.role}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group relative pb-14 last:pb-0"
            >
              <span className="absolute -left-[42px] top-1.5 grid h-5 w-5 place-items-center md:-left-[54px]">
                <span className="absolute inset-0 rounded-full bg-[color:var(--neon-blue)]/30 blur-md" />
                <span className="relative h-2 w-2 rounded-full bg-[color:var(--neon-cyan)]" />
              </span>
              <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{it.year}</div>
                  <h3 className="mt-1 font-display text-2xl font-semibold">{it.role}</h3>
                  <div className="text-sm text-[color:var(--neon-cyan)]">{it.org}</div>
                </div>
                <p className="max-w-md text-sm text-muted-foreground md:text-right">{it.note}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}