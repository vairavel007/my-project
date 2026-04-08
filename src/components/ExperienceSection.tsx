import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const timeline = [
  {
    type: "work" as const,
    title: "Senior Frontend Developer",
    org: "Tech Corp",
    period: "2023 – Present",
    desc: "Leading frontend architecture, mentoring junior developers, and building scalable React applications.",
  },
  {
    type: "work" as const,
    title: "Full Stack Developer",
    org: "StartupXYZ",
    period: "2021 – 2023",
    desc: "Built and maintained multiple client-facing applications using React, Node.js, and MongoDB.",
  },
  {
    type: "edu" as const,
    title: "B.Tech in Computer Science",
    org: "University of Technology",
    period: "2017 – 2021",
    desc: "Graduated with honors. Focus on web technologies and software engineering.",
  },
  {
    type: "work" as const,
    title: "Frontend Intern",
    org: "Digital Agency",
    period: "2020 – 2021",
    desc: "Developed responsive websites and landing pages for various clients.",
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-2">My Journey</p>
          <h2 className="section-heading">Experience & Education</h2>
        </motion.div>

        <div className="relative max-w-2xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
              className={`relative flex items-start mb-10 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1.5 mt-6 z-10 shadow-lg shadow-primary/30" />

              {/* Card */}
              <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-0 md:mr-auto md:text-right" : "md:pl-0 md:ml-auto"}`}>
                <div className="glass-card-hover p-5">
                  <div className={`flex items-center gap-2 mb-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                    {item.type === "work" ? (
                      <Briefcase size={14} className="text-primary" />
                    ) : (
                      <GraduationCap size={14} className="text-accent" />
                    )}
                    <span className="text-xs text-primary font-medium">{item.period}</span>
                  </div>
                  <h3 className="font-heading font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{item.org}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Download resume */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
          >
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
