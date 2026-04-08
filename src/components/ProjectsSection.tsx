import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";

type Tech = "React" | "Node.js" | "TypeScript" | "MongoDB" | "Tailwind" | "Python" | "MERN";

const projects: {
  title: string;
  desc: string;
  longDesc: string;
  tech: Tech[];
  demo: string;
  github: string;
  image: string;
}[] = [
  {
    title: "E-Commerce Platform",
    desc: "Full-stack shopping experience with payments",
    longDesc: "A complete e-commerce solution with user authentication, product management, shopping cart, Stripe payment integration, and order tracking. Built with the MERN stack.",
    tech: ["React", "Node.js", "MongoDB", "MERN"],
    demo: "#",
    github: "#",
    image: "🛒",
  },
  {
    title: "Task Management App",
    desc: "Real-time collaborative task board",
    longDesc: "Kanban-style project management tool with drag-and-drop, real-time updates via WebSockets, user roles, and activity tracking.",
    tech: ["React", "TypeScript", "Node.js", "Tailwind"],
    demo: "#",
    github: "#",
    image: "📋",
  },
  {
    title: "AI Content Generator",
    desc: "AI-powered content creation tool",
    longDesc: "Leverages OpenAI API to generate blog posts, social media captions, and marketing copy. Includes template system and history.",
    tech: ["React", "TypeScript", "Python", "Tailwind"],
    demo: "#",
    github: "#",
    image: "🤖",
  },
  {
    title: "Portfolio Dashboard",
    desc: "Analytics dashboard with charts",
    longDesc: "Interactive data visualization dashboard with real-time charts, filtering, and export functionality. Responsive design with dark mode.",
    tech: ["React", "TypeScript", "Tailwind"],
    demo: "#",
    github: "#",
    image: "📊",
  },
];

const allTech: ("All" | Tech)[] = ["All", "React", "Node.js", "TypeScript", "MongoDB", "Python"];

const ProjectsSection = () => {
  const [filter, setFilter] = useState<"All" | Tech>("All");
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const filtered = filter === "All" ? projects : projects.filter((p) => p.tech.includes(filter));

  return (
    <section id="projects" className="py-24">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-2">My Work</p>
          <h2 className="section-heading">Featured Projects</h2>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-2 mb-10 flex-wrap"
        >
          {allTech.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === t
                  ? "bg-primary text-primary-foreground"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </motion.div>

        {/* Project cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
                className="glass-card-hover p-6 cursor-pointer group"
                onClick={() => setSelected(p)}
              >
                <div className="text-4xl mb-4">{p.image}</div>
                <h3 className="font-heading font-semibold text-lg mb-1">{p.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-md text-[10px] font-medium bg-primary/10 text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={p.demo}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                  <a
                    href={p.github}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github size={14} /> Code
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card glow-border p-8 max-w-lg w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
              <div className="text-5xl mb-4">{selected.image}</div>
              <h3 className="font-heading font-bold text-2xl mb-2">{selected.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{selected.longDesc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {selected.tech.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={selected.demo}
                  className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
                <a
                  href={selected.github}
                  className="px-5 py-2.5 rounded-lg glass-card text-sm font-medium hover:border-primary/30 transition-colors flex items-center gap-2"
                >
                  <Github size={14} /> Source Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
