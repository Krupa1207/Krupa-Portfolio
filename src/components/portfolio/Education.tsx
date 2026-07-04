import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AmbientLights } from "./AmbientLights";
import { Tilt3D } from "../ui/Tilt3D";
import eduLaptop from "../../assets/edu-laptop.jpg";
import eduLaw from "../../assets/edu-law.jpg";
import eduBooks from "../../assets/edu-books.jpg";

type EduItem = {
  degree: string;
  school: string;
  detail: string;
  image: string;
  alt: string;
};

const education: EduItem[] = [
  {
    degree: "M.S. Computer Science",
    school: "New Jersey Institute of Technology",
    detail: "Recent Graduate",
    image: eduLaptop,
    alt: "3D laptop with code editor",
  },
  {
    degree: "Postgraduate Diploma LPC + MSc Law, Business & Management",
    school: "The University of Law",
    detail: "Route to qualification as a solicitor",
    image: eduLaw,
    alt: "3D golden scales of justice with law book and contract",
  },
  {
    degree: "LLB Business Law",
    school: "University of East London",
    detail: "Bachelor's degree in law",
    image: eduBooks,
    alt: "3D stack of law books with wooden gavel",
  },
];

export function Education() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="education" ref={ref} className="relative overflow-hidden py-32 md:py-48">
      <AmbientLights variant="violet" density="medium" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-[1fr_1.4fr] md:px-10">
        <motion.div style={{ y }} className="md:sticky md:top-32 md:self-start">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--neon-cyan,#22d3ee)]">
            02 — Education
          </div>

          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Academic foundation across{" "}
            <span className="italic">technology</span>, law, and business.
          </h2>
        </motion.div>

        <div className="space-y-6">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-[color:var(--neon-cyan,#22d3ee)]/40 hover:bg-white/[0.06]"
            >
              <div className="grid gap-6 md:grid-cols-[220px_1fr] md:items-center">
                <Tilt3D className="mx-auto w-full max-w-[220px]">
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_20px_60px_-20px_rgba(34,211,238,0.35)]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover [transform:translateZ(30px)]"
                      draggable={false}
                    />
                  </div>
                </Tilt3D>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--neon-cyan,#22d3ee)]">
                    {item.detail}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold text-foreground">
                    {item.degree}
                  </h3>

                  <p className="mt-2 text-lg text-muted-foreground">
                    {item.school}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}