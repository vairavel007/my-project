import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

type Category = "All" | "Frontend" | "Backend" | "Tools";

const skills: { name: string; level: number; category: Exclude<Category, "All"> }[] = [
  { name: "React / Next.js", level: 92, category: "Frontend" },
  { name: "TypeScript", level: 88, category: "Frontend" },
  { name: "Tailwind CSS", level: 95, category: "Frontend" },
  { name: "HTML / CSS", level: 96, category: "Frontend" },
  { name: "Node.js", level: 85, category: "Backend" },
  { name: "Express.js", level: 80, category: "Backend" },
  { name: "MongoDB", level: 78, category: "Backend" },
  { name: "PostgreSQL", level: 75, category: "Backend" },
  { name: "Python", level: 70, category: "Backend" },
  { name: "Git / GitHub", level: 90, category: "Tools" },
  { name: "Docker", level: 65, category: "Tools" },
  { name: "Figma", level: 82, category: "Tools" },
];

const categories: Category[] = ["All", "Frontend", "Backend", "Tools"];

const SkillsSection = () => {
  const [active, setActive] = useState<Category>("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const filtered = active === "All" ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="py-24">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-2">My Skills</p>
          <h2 className="section-heading">What I Do Best</h2>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center gap-2 mb-10 flex-wrap"
        >
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                active === c
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {filtered.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ x: -20, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.05, duration: 0.4 }}
              className="glass-card-hover p-5 group"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium text-sm">{skill.name}</span>
                <span className="text-xs text-primary font-semibold">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ delay: 0.5 + i * 0.05, duration: 0.8, ease: "easeOut" }}
                  className="skill-bar-fill"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
