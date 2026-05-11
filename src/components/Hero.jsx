import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Database, Shield, Zap, Sparkles, Terminal as TerminalIcon, Cpu, Globe, Server, FileDown, MousePointer2, Code2, Box } from "lucide-react";
import { useAppContext } from "../context/AppContext";

const FULL_LOGS = [
  { type: "info", text: "> Initializing Backend Core..." },
  { type: "success", text: "[OK] NestJS Engine Ready" },
  { type: "db", text: "[DB] PostgreSQL Connected" },
  { type: "redis", text: "[REDIS] Cache Layer: Active" },
  { type: "docker", text: "[DOCKER] Containers Up: 12/12" },
  { type: "auth", text: "[SECURE] JWT Handlers Initialized" },
  { type: "api", text: "[REST] API v2.0 Live on Port 4000" },
  { type: "ready", text: "> System: HEALTHY / READY" }
];

function BackendTerminal() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      setLogs(prev => {
        if (current >= FULL_LOGS.length) {
          current = 0;
          return [];
        }
        const nextLogs = [...prev.slice(-7), FULL_LOGS[current]];
        current++;
        return nextLogs;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-[#0d1117] rounded-[1.5rem] md:rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden font-mono flex flex-col">
      {/* Terminal Title Bar */}
      <div className="bg-white/5 border-b border-white/10 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
        <div className="flex gap-1.5 md:gap-2">
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-amber-500/50" />
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-emerald-500/50" />
        </div>
        <div className="flex items-center gap-2 text-[8px] md:text-[10px] text-white/30 uppercase tracking-widest font-bold">
          <TerminalIcon className="w-3 h-3" />
          server_core.sh
        </div>
      </div>

      {/* Terminal Content */}
      <div className="flex-grow p-5 md:p-8 flex flex-col gap-2 md:gap-3">
        {logs.map((log, i) => (
          <motion.div
            key={i + log.text}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-3 md:gap-4 text-[10px] sm:text-xs md:text-base"
          >
            <span className="text-white/20 select-none min-w-[12px]">{i + 1}</span>
            <span className={`font-medium break-all ${
              log.type === 'success' ? 'text-emerald-400' :
              log.type === 'db' ? 'text-blue-400' :
              log.type === 'redis' ? 'text-rose-400' :
              log.type === 'ready' ? 'text-primary' :
              'text-white/70'
            }`}>
              {log.text}
            </span>
          </motion.div>
        ))}
        {/* Cursor */}
        <motion.div 
          animate={{ opacity: [1, 0, 1] }} 
          transition={{ duration: 0.8, repeat: Infinity }}
          className="w-1.5 h-3.5 md:w-2 md:h-5 bg-primary/80 ml-6 md:ml-8"
        />
      </div>

      {/* Terminal Bottom Info */}
      <div className="p-3 md:p-4 bg-primary/5 border-t border-white/5 flex items-center justify-between px-6 md:px-8 text-[8px] md:text-[10px] text-primary/40 font-bold uppercase tracking-widest">
         <div className="flex items-center gap-2">
            <Cpu className="w-2.5 h-2.5 md:w-3 md:h-3" />
            CPU: 12%
         </div>
         <div className="flex items-center gap-2">
            <Globe className="w-2.5 h-2.5 md:w-3 md:h-3" />
            UPTIME: 99.9%
         </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { t } = useAppContext();
  
  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <section id="hero" className="relative min-h-[100vh] md:min-h-[110vh] flex items-center justify-center pt-24 md:pt-32 pb-16 md:pb-20 overflow-hidden">
      {/* Dynamic Mesh Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(59,130,246,0.15),transparent_50%)]" />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/10 rounded-full blur-[80px] md:blur-[120px]" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
          
          {/* Left Content */}
          <div className="text-left order-1 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-primary/5 border border-primary/20 text-primary text-[10px] md:text-sm font-bold mb-6 md:mb-10 backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span className="uppercase tracking-[0.2em]">{t.hero.ready}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter text-textPrimary mb-6 md:mb-8 leading-[0.95] md:leading-[0.9]"
            >
              <span className="block mb-2">I am</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">
                Samandar.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg md:text-2xl text-textSecondary max-w-xl mb-10 md:mb-12 font-medium leading-relaxed"
            >
              {t.hero.desc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 md:gap-6"
            >
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center gap-2 px-5 md:px-6 py-2.5 md:py-3 rounded-xl bg-primary text-white font-bold text-xs md:text-sm transition-all hover:scale-105 active:scale-95 shadow-[0_10px_30px_-10px_rgba(59,130,246,0.5)]"
              >
                <span className="relative z-10">{t.hero.projectsBtn}</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-2 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 md:px-6 py-2.5 md:py-3 rounded-xl bg-surface/50 border border-black/5 dark:border-white/10 text-textPrimary font-bold text-xs md:text-sm hover:bg-black/5 dark:hover:bg-white/10 transition-all backdrop-blur-md hover:scale-105"
              >
                <Zap className="w-5 h-5 text-primary" />
                {t.hero.contactBtn}
              </a>
              <a
                href="/Samandar_Resume.docx"
                download
                className="inline-flex items-center justify-center gap-2 px-5 md:px-6 py-2.5 md:py-3 rounded-xl bg-primary/10 border border-primary/20 text-primary font-bold text-xs md:text-sm hover:bg-primary/20 transition-all backdrop-blur-md hover:scale-105"
              >
                <FileDown className="w-5 h-5" />
                {t.hero.cvBtn}
              </a>
            </motion.div>
          </div>

          {/* Right Visual (Interactive Terminal) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="order-2 lg:order-2 flex justify-center lg:justify-end w-full"
          >
            <motion.div
              style={{ rotateX, rotateY }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-full max-w-[500px] aspect-video sm:aspect-[4/3] group perspective-1000"
            >
              <div className="absolute inset-0 bg-primary/20 rounded-[2rem] md:rounded-[2.5rem] blur-[60px] md:blur-[80px] -z-10 opacity-30 group-hover:opacity-60 transition-opacity" />
              <BackendTerminal />
              
              {/* Floating Decorative Elements - Hidden on mobile for clutter-free look */}
              <motion.div 
                 animate={{ y: [0, -10, 0] }} 
                 transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                 className="hidden md:flex absolute -top-6 -right-6 p-4 rounded-2xl bg-surface/80 border border-black/5 dark:border-white/10 shadow-2xl backdrop-blur-xl z-20"
              >
                <Server className="w-8 h-8 text-primary" />
              </motion.div>
              
              <motion.div 
                 animate={{ y: [0, 10, 0] }} 
                 transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                 className="hidden md:flex absolute -bottom-6 -left-6 p-4 rounded-2xl bg-surface/80 border border-black/5 dark:border-white/10 shadow-2xl backdrop-blur-xl z-20"
              >
                <Shield className="w-8 h-8 text-emerald-400" />
              </motion.div>

              <motion.div 
                 animate={{ y: [0, 15, 0], x: [0, 5, 0] }} 
                 transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.5 }}
                 className="hidden md:flex absolute top-1/2 -left-12 p-3 rounded-xl bg-surface/60 border border-black/5 dark:border-white/5 shadow-xl backdrop-blur-lg z-10"
              >
                <Code2 className="w-6 h-6 text-accent" />
              </motion.div>

              <motion.div 
                 animate={{ y: [0, -15, 0], x: [0, -5, 0] }} 
                 transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1.5 }}
                 className="hidden md:flex absolute bottom-1/4 -right-8 p-3 rounded-xl bg-surface/60 border border-black/5 dark:border-white/5 shadow-xl backdrop-blur-lg z-10"
              >
                <Box className="w-6 h-6 text-primary/60" />
              </motion.div>
            </motion.div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-textSecondary opacity-40">Keep Scrolling</span>
          <div className="w-6 h-10 rounded-full border-2 border-textSecondary/20 flex justify-center p-1.5">
            <motion.div 
               animate={{ y: [0, 12, 0] }}
               transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
               className="w-1.5 h-1.5 rounded-full bg-primary" 
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
