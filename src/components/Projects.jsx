import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GitBranch, ExternalLink, FolderGit2, Cpu, Database, Server, Hexagon } from "lucide-react";
import { useAppContext } from "../context/AppContext";

function ProjectCard({ project, t }) {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function onMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      onMouseMove={onMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative rounded-[2rem] md:rounded-[2.5rem] bg-surface/50 border border-black/5 dark:border-white/5 p-1 h-full transition-all duration-500 hover:border-primary/30 hover:shadow-[0_0_80px_-20px_rgba(59,130,246,0.15)]"
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2rem] md:rounded-[2.5rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(59,130,246,0.1), transparent 40%)`
          ),
        }}
      />

      <div className="relative h-full rounded-[1.9rem] md:rounded-[2.4rem] bg-background/40 backdrop-blur-xl p-6 md:p-10 flex flex-col border border-black/5 dark:border-white/5">
        {/* Header Icon & Title */}
        <div className="flex items-start justify-between mb-6 md:mb-8">
          <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-surface border border-black/5 dark:border-white/10 text-primary shadow-inner group-hover:scale-110 transition-transform duration-500">
            {project.icon}
          </div>
          <div className="flex gap-2">
            <a 
              href={project.github} 
              target="_blank" 
              rel="noreferrer"
              className="p-2 md:p-2.5 rounded-lg bg-surface border border-black/5 dark:border-white/5 text-textSecondary hover:text-primary hover:border-primary/30 transition-all"
            >
              <GitBranch className="w-4 h-4 md:w-5 md:h-5" />
            </a>
          </div>
        </div>

        <div className="flex-grow">
          <h3 className="text-xl md:text-3xl font-black text-textPrimary mb-3 md:mb-4 group-hover:text-primary transition-colors duration-300 leading-tight">
            {project.title}
          </h3>
          <p className="text-sm md:text-lg text-textSecondary mb-6 md:mb-8 leading-relaxed line-clamp-4">
            {project.description}
          </p>
          
          {/* Architecture Badge */}
          <div className="inline-flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl bg-primary/5 border border-primary/10 mb-6 md:mb-8 w-full">
            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] md:text-xs font-mono text-primary font-bold uppercase tracking-wider">
              {project.archNote}
            </span>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-auto">
          <div className="flex flex-wrap gap-1.5 md:gap-2 pt-6 md:pt-8 border-t border-white/5">
            {project.tech.map((tech, i) => (
              <span 
                key={i} 
                className="px-2 md:px-3 py-1 md:py-1.5 rounded-md md:rounded-lg bg-surface border border-black/5 dark:border-white/5 text-[9px] md:text-[11px] font-bold text-textSecondary uppercase tracking-widest group-hover:text-textPrimary group-hover:border-primary/20 transition-all"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { t } = useAppContext();

  const projects = [
    {
      title: t.projects.p1.title,
      description: t.projects.p1.desc,
      archNote: t.projects.p1.arch,
      tech: ["express", "TypeScript", "PostgreSQL", "Redis", "JWT", "Prisma"],
      github: "https://github.com/SamandarHamroqulov",
      icon: <Cpu className="w-6 h-6" />
    },
    {
      title: t.projects.p2.title,
      description: t.projects.p2.desc,
      archNote: t.projects.p2.arch,
      tech: ["Node.js", "Express", "PostgreSQL", "Clean Architecture"],
      github: "https://github.com/SamandarHamroqulov",
      icon: <Server className="w-6 h-6" />
    },
    {
      title: t.projects.p3.title,
      description: t.projects.p3.desc,
      archNote: t.projects.p3.arch,
      tech: ["Node.js", "Telegraf", "MongoDB", "Docker"],
      github: "https://github.com/SamandarHamroqulov",
      icon: <Database className="w-6 h-6" />
    }
  ];

  return (
    <section id="projects" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-primary/5 rounded-full blur-[100px] md:blur-[150px] pointer-events-none -translate-y-1/2 translate-x-1/4" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-surface border border-black/5 dark:border-white/10 text-primary font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] mb-4 md:mb-6"
          >
            <Hexagon className="w-4 h-4" />
            {t.projects.label}
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-black mb-6 md:mb-8 text-textPrimary tracking-tight leading-tight"
          >
            {t.projects.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl text-textSecondary max-w-3xl mx-auto font-medium"
          >
            {t.projects.subtitle}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
