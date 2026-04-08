import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import ParticlesBackground from "./ParticlesBackground";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticlesBackground />

      <div className="container relative z-10 flex flex-col items-center text-center gap-6 pt-20">
        {/* Avatar */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="w-32 h-32 rounded-full glass-card glow-border animate-float flex items-center justify-center overflow-hidden"
        >
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-4xl font-heading font-bold text-primary-foreground">
            JD
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-2">
            Welcome to my world
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-4">
            Hi, I'm <span className="gradient-text">John Doe</span>
          </h1>
          <div className="text-xl md:text-2xl text-muted-foreground h-8">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "React Enthusiast",
                2000,
                "UI/UX Designer",
                2000,
                "Problem Solver",
                2000,
              ]}
              repeat={Infinity}
              speed={40}
              className="text-primary font-medium"
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="max-w-lg text-muted-foreground text-sm md:text-base"
        >
          Crafting beautiful, performant web experiences with modern technologies.
          Let's build something amazing together.
        </motion.p>

        {/* Social links */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex gap-4"
        >
          {[
            { icon: Github, href: "#", label: "GitHub" },
            { icon: Linkedin, href: "#", label: "LinkedIn" },
            { icon: Mail, href: "#contact", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              className="p-3 glass-card-hover rounded-xl group"
              aria-label={label}
            >
              <Icon size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 animate-bounce text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowDown size={20} />
        </motion.a>
      </div>
    </section>
  );
};

export default HeroSection;
