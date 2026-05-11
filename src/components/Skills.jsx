import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Server, Database, Container, Terminal, Cpu, Blocks, Cpu as Core, Code2 } from "lucide-react";
import { useAppContext } from "../context/AppContext";

function SkillCard({ category, idx, t }) {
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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className="group relative p-1 rounded-2xl md:rounded-3xl bg-surface/50 border border-black/5 dark:border-white/5 transition-all duration-500 hover:border-primary/40"
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl md:rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) => `radial-gradient(400px circle at ${x}px ${y}px, rgba(59, 130, 246, 0.1), transparent 40%)`
          ),
        }}
      />

      <div className="relative h-full bg-background/50 backdrop-blur-xl p-8 md:p-10 rounded-[1rem] md:rounded-[1.4rem] overflow-hidden border border-black/5 dark:border-white/5">
        <div className="flex items-center gap-4 mb-6 md:mb-10">
          <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-surface border border-black/5 dark:border-white/10 text-primary shadow-lg group-hover:scale-110 transition-transform duration-500">
            {category.icon}
          </div>
          <h3 className="text-xl md:text-2xl font-black text-textPrimary tracking-tight">{category.title}</h3>
        </div>
        
        <div className="flex flex-wrap gap-2 md:gap-3">
          {category.items.map((item, i) => (
            <div 
              key={i} 
              className="px-4 md:px-5 py-2 md:py-3 rounded-xl md:rounded-2xl bg-surface border border-black/5 dark:border-white/5 text-textSecondary text-xs md:text-sm font-bold tracking-wide group-hover:text-textPrimary group-hover:border-primary/20 transition-all duration-300"
            >
              {item}
            </div>
          ))}
        </div>

        {/* Subtle Background Pattern */}
        <div className="absolute -bottom-10 -right-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none scale-[3] md:scale-[4]">
          {category.icon}
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { t } = useAppContext();

  const skillCategories = [
    {
      title: "Core Architecture",
      icon: <Blocks className="w-8 h-8" />,
      items: ["Node.js", "Express.js", "NestJS", "TypeScript"]
    },
    {
      title: "Persistent Systems",
      icon: <Database className="w-8 h-8" />,
      items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"]
    },
    {
      title: "DevOps & Cloud",
      icon: <Container className="w-8 h-8" />,
      items: ["Docker", "Git", "Postman", "Linux"]
    }
  ];

  return (
    <section id="skills" className="py-20 md:py-32 relative bg-background overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[1000px] h-[600px] md:h-[1000px] bg-primary/5 rounded-full blur-[100px] md:blur-[200px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-black mb-6 md:mb-8 text-textPrimary tracking-tight"
          >
            {t.skills.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl text-textSecondary max-w-3xl mx-auto font-medium"
          >
            {t.skills.subtitle}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {skillCategories.map((category, idx) => (
            <SkillCard key={idx} category={category} idx={idx} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
