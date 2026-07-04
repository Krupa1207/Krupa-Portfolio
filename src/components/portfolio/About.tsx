import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AmbientLights } from "./AmbientLights";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="about" ref={ref} className="relative py-32 md:py-48">
      <AmbientLights variant="violet" density="medium" />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-[1fr_1.4fr] md:px-10">
        <motion.div style={{ y }} className="md:sticky md:top-32 md:self-start">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--neon-cyan)]">
            01 — About
          </div>

          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Bridging <span className="italic">law</span>, technology, and data.
          </h2>
        </motion.div>

        <div className="space-y-8 text-lg leading-relaxed text-muted-foreground md:text-xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-foreground/90 text-balance"
          >
            I am a recent Computer Science graduate with a background in law,
            business, and analytics. I enjoy working at the intersection of
            technology and problem-solving, using data and software to create
            practical, structured, and meaningful solutions.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            My academic journey combines a Master&apos;s in Computer Science
            from New Jersey Institute of Technology with legal training through
            my LLB, LPC, and MSc in Law, Business and Management. This gives me
            a unique perspective across technology, compliance, business
            processes, and analytical decision-making.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            I am currently seeking entry-level opportunities in data analytics,
            business analytics, financial analytics, legal technology, and
            technology-focused analyst roles where I can apply my technical,
            analytical, and legal background.
          </motion.p>

        </div>
      </div>
    </section>
  );
}