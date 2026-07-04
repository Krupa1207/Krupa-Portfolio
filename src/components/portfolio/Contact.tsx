import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Github, Linkedin, Twitter } from "lucide-react";
import { AmbientLights } from "./AmbientLights";
import { Spinning3DIcon, StatIcons } from "../ui/Spinning3DIcon";


export function Contact() {
  return (
    <section id="contact" className="relative py-32 md:py-48">
      <AmbientLights variant="mixed" density="high" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="glass-strong relative overflow-hidden rounded-3xl px-8 py-16 md:px-16 md:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-br from-[color:var(--neon-purple)]/40 via-[color:var(--neon-blue)]/30 to-transparent blur-3xl"
          />

          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute right-8 top-8 hidden h-28 w-28 rounded-full border border-white/10 bg-white/[0.03] md:block"
          >
            <div className="absolute inset-3 rounded-full border border-[color:var(--neon-cyan)]/30" />
            <div className="absolute inset-x-4 top-1/2 h-px bg-white/10" />
            <div className="absolute inset-y-4 left-1/2 w-px bg-white/10" />
            <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[color:var(--neon-cyan)] shadow-[0_0_30px_oklch(0.78_0.18_230)]" />
          </motion.div>

          <div className="relative">
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--neon-cyan)]">
              05 — Connect
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-4 max-w-4xl font-display text-5xl font-semibold tracking-tight md:text-7xl text-balance"
            >
              Where <span className="gradient-text">law</span>,{" "}
              <span className="gradient-text">data</span> &{" "}
              <span className="gradient-text">technology</span> meet.
            </motion.h2>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              I’m building a career at the intersection of software, analytics,
              and legal-tech. Open to analyst, data, tax and technology roles
              where I can turn complex problems into clear, useful solutions.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="mailto:krupadulobo17@gmail.com"
                data-cursor="hover"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:shadow-[0_20px_60px_-10px_oklch(0.72_0.19_255/0.6)]"
              >
                <Mail className="h-4 w-4" />
                Email Me
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <div className="flex items-center gap-1">
                {[
                  {
                    icon: Github,
                    label: "GitHub",
                    href: "https://github.com/Krupa1207",
                  },
                  {
                    icon: Linkedin,
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/in/krupadulobo12/",
                  },
                  {
                    icon: Twitter,
                    label: "Email",
                    href: "mailto:krupadulobo17@gmail.com",
                  },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    hrefLang="en"
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                    data-cursor="hover"
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-muted-foreground transition hover:border-[color:var(--neon-blue)]/40 hover:text-foreground"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "GitHub",
                  text: "Explore my projects, code, and technical work.",
                  href: "https://github.com/Krupa1207",
                  icon: Github,
                },
                {
                  title: "LinkedIn",
                  text: "Connect with me professionally and view my journey.",
                  href: "https://www.linkedin.com/in/krupadulobo12/",
                  icon: Linkedin,
                },
                {
                  title: "Email",
                  text: "Reach out directly for roles, projects, or collaborations.",
                  href: "mailto:krupadulobo17@gmail.com",
                  icon: Mail,
                },
              ].map(({ title, text, href, icon: Icon }) => (
                <a
                  key={title}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                  data-cursor="hover"
                  className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-[color:var(--neon-cyan)]/40 hover:bg-white/[0.06]"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-foreground">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </a>
              ))}
            </div>

            <div className="mt-14 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-4">
              {[
                ["Focus", "Data + Tech"],
                ["Background", "Law + CS"],
                ["Seeking", "Analyst Roles"],
                ["Location", "Willing to relocate"],
              ].map(([k, v]) => {
                const icon = StatIcons[k as keyof typeof StatIcons];

                return (
                  <motion.div
                    key={k}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{
                      y: -12,
                      rotateX: 8,
                      rotateY: -8,
                      scale: 1.03,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 220,
                      damping: 18,
                    }}
                    style={{
                      transformStyle: "preserve-3d",
                    }}
                    className="group relative min-h-[240px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-[color:var(--neon-cyan)]/50 hover:bg-white/[0.06] hover:shadow-[0_30px_80px_-30px_oklch(0.78_0.18_230/0.75)]"
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-[color:var(--neon-cyan)]/10 opacity-0 transition group-hover:opacity-100"
                    />

                    <div className="relative flex h-full flex-col justify-between">
                      <motion.div
                        whileHover={{
                          y: -10,
                          rotateX: 18,
                          rotateY: 18,
                          scale: 1.18,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 14,
                        }}
                        style={{
                          transformStyle: "preserve-3d",
                        }}
                        className="grid h-24 w-24 place-items-center rounded-3xl border border-white/10 bg-white/[0.06] shadow-[0_25px_80px_-25px_oklch(0.78_0.18_230/0.95)]"
                      >
                        {icon && <Spinning3DIcon icon={icon} size={56} />}
                      </motion.div>

                      <div className="mt-10">
                        <div className="text-2xl font-medium text-foreground">
                          {k}
                        </div>

                        <div className="mt-2 text-lg text-muted-foreground">
                          {v}
                        </div>

                        <div className="mt-5 h-px w-10 bg-[color:var(--neon-cyan)] transition-all group-hover:w-20" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground md:flex-row md:items-center">
              <div>© 2026 Krupa Dulobo</div>

              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--neon-emerald)]" />
                Open to Opportunities
              </div>

              <div>Built with React • TypeScript • Framer Motion</div>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}