import { useState, useEffect } from "react";
import { Menu, X, GitBranch, Hexagon, Sun, Moon, Globe, Terminal, FileDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppContext } from "../context/AppContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, theme, toggleTheme, t } = useAppContext();

  const navLinks = [
    { name: t.nav.about, href: "#about" },
    { name: t.nav.skills, href: "#skills" },
    { name: t.nav.projects, href: "#projects" },
    { name: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-[100] transition-all duration-500 px-4 pt-4 sm:px-6 sm:pt-6 ${
        scrolled ? "pointer-events-none" : ""
      }`}
    >
      <div className={`max-w-7xl mx-auto transition-all duration-500 ${
        scrolled ? "bg-background/80 backdrop-blur-2xl border border-black/10 dark:border-white/10 shadow-xl shadow-black/5 rounded-[2rem] pointer-events-auto" : ""
      }`}>
        <div className="flex justify-between items-center h-20 px-6 md:px-10">
          
          <div className="flex items-center gap-6">
            <a href="#hero" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute -inset-1 bg-primary/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-2 rounded-lg bg-primary/10 border border-primary/20">
                  <Hexagon className="w-6 h-6 text-primary transition-transform group-hover:rotate-12" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl tracking-tighter text-textPrimary uppercase leading-none">Samandar</span>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                  </span>
                  <span className="text-[9px] font-bold text-textSecondary uppercase tracking-widest opacity-60">System Online</span>
                </div>
              </div>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center bg-surface/50 border border-white/5 rounded-2xl p-1.5 backdrop-blur-md">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-6 py-2 text-textSecondary hover:text-textPrimary hover:bg-black/5 dark:hover:bg-white/5 transition-all rounded-xl text-sm font-bold tracking-wide"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 ml-4">
              {/* Language Switcher */}
              <div className="relative group">
                <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface/50 border text-textSecondary hover:text-primary transition-all backdrop-blur-md">
                  <Globe className="w-5 h-5 transition-transform group-hover:rotate-12" />
                </button>
                <div className="absolute top-full right-0 mt-3 p-2 bg-surface/90 border border-black/5 dark:border-white/10 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all backdrop-blur-xl min-w-[120px]">
                  {['en', 'ru', 'uz'].map(l => (
                    <button
                      key={l}
                      onClick={() => setLang(l)}
                      className={`block w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors ${lang === l ? 'text-primary bg-primary/5' : 'text-textSecondary'}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface/50 border text-textSecondary hover:text-amber-400 transition-all backdrop-blur-md"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <a
                href="https://docs.google.com/document/d/1ayQMHPyIUq7alueABARUefvABX1r0D8A/export?format=docx"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface/50 border border-black/5 dark:border-white/10 text-primary hover:bg-black/5 dark:hover:bg-white/10 transition-all backdrop-blur-md hover:scale-105 active:scale-95"
                title={t.hero.cvBtn}
              >
                <FileDown className="w-5 h-5" />
              </a>

              <a
                href="https://github.com/SamandarHamroqulov"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary text-white hover:bg-primary/90 transition-all shadow-lg hover:scale-105 active:scale-95"
              >
                <GitBranch className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
             <button
                onClick={toggleTheme}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface/50 border border-white/5 text-textSecondary"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface/50 border text-textSecondary hover:text-primary transition-all"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="md:hidden mt-4 fixed left-4 right-4 bg-background/95 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-6 z-[100]"
          >
            <div className="space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-6 py-4 text-lg font-black text-textSecondary hover:text-primary hover:bg-primary/5 rounded-2xl transition-all border border-transparent hover:border-black/5 dark:hover:border-white/5"
                >
                  {link.name}
                </a>
              ))}
              
              <div className="pt-6 border-t border-white/5 flex flex-col gap-4">
                 <div className="flex gap-2">
                    {['en', 'ru', 'uz'].map(l => (
                      <button
                        key={l}
                        onClick={() => setLang(l)}
                        className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${lang === l ? 'bg-primary text-white' : 'bg-surface/50 border border-white/5 text-textSecondary'}`}
                      >
                        {l}
                      </button>
                    ))}
                 </div>
                  <a
                    href="https://docs.google.com/document/d/1ayQMHPyIUq7alueABARUefvABX1r0D8A/export?format=docx"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-primary/10 border border-primary/20 text-primary font-bold transition-all"
                  >
                    <FileDown className="w-4 h-4" /> {t.hero.cvBtn}
                  </a>

                  <a
                    href="https://github.com/SamandarHamroqulov"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-surface border text-textSecondary font-bold"
                  >
                    <GitBranch className="w-4 h-4" /> GitHub
                  </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
