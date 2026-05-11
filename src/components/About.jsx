import { motion } from "framer-motion";
import { Server, Database, Shield, Box, Code2, Zap } from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function About() {
  const { t } = useAppContext();

  const stats = [
    { label: "Experience", value: "1+ Year", icon: <Zap className="w-5 h-5" /> },
    { label: "Systems", value: "Production Ready", icon: <Box className="w-5 h-5" /> },
    { label: "Integrations", value: "Scalable", icon: <Code2 className="w-5 h-5" /> }
  ];

  return (
    <section id="about" className="py-20 md:py-32 relative bg-background border-y border-black/5 dark:border-white/5 overflow-hidden">
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="inline-flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-6 md:mb-10"
            >
              The Backend Architect
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-black mb-8 md:mb-10 text-textPrimary leading-[1.1] md:leading-[0.9] tracking-tight"
            >
              Designing {t.about.title}
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6 md:space-y-8"
            >
              <p className="text-lg md:text-2xl text-textSecondary leading-relaxed font-medium">
                {t.about.p1}
              </p>
              <p className="text-lg md:text-2xl text-textSecondary leading-relaxed font-medium">
                {t.about.p2}
              </p>
            </motion.div>

            {/* Quick Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-12 md:mt-16 flex flex-col sm:flex-row gap-4 md:gap-6"
            >
              {stats.map((stat, i) => (
                <div key={i} className="flex-1 p-5 md:p-6 rounded-2xl md:rounded-3xl bg-surface/50 border border-black/5 dark:border-white/5 hover:border-primary/20 transition-all group shadow-sm">
                   <div className="text-primary mb-3 md:mb-4 group-hover:scale-110 transition-transform">{stat.icon}</div>
                   <div className="text-xl md:text-2xl font-black text-textPrimary mb-1">{stat.value}</div>
                   <div className="text-[10px] md:text-sm text-textSecondary font-bold uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Visual (Infographic) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 order-1 lg:order-2">
            {[
              { icon: <Server />, title: t.about.apiTitle, desc: t.about.apiDesc, color: "text-primary" },
              { icon: <Database />, title: t.about.dbTitle, desc: t.about.dbDesc, color: "text-accent" },
              { icon: <Shield />, title: t.about.authTitle, desc: t.about.authDesc, color: "text-emerald-400" },
              { icon: <Zap />, title: "Real-time", desc: "Building responsive architectures with Redis and WebSockets.", color: "text-amber-400" }
            ].map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] bg-surface/50 border border-black/5 dark:border-white/5 backdrop-blur-md shadow-xl md:shadow-2xl relative group overflow-hidden"
              >
                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-background border border-black/5 dark:border-white/5 flex items-center justify-center mb-6 md:mb-10 ${card.color} group-hover:scale-110 transition-transform`}>
                  {card.icon}
                </div>
                <h3 className="text-base md:text-lg font-black mb-2 md:mb-4 text-textPrimary tracking-tight">{card.title}</h3>
                <p className="text-xs md:text-sm text-textSecondary leading-relaxed font-bold">{card.desc}</p>
                <div className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-[100%] pointer-events-none" />
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
