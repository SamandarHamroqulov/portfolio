import { Hexagon } from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function Footer() {
  const { t } = useAppContext();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black/5 dark:border-white/10 bg-surface/50 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(59,130,246,0.05),transparent_70%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex items-center gap-3 opacity-90 hover:opacity-100 transition-opacity cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Hexagon className="w-5 h-5 text-primary" />
            </div>
            <span className="font-black text-xl tracking-tight text-textPrimary uppercase">Samandar</span>
          </div>

          <p className="text-textSecondary text-xs md:text-sm text-center md:text-left font-medium">
            &copy; {currentYear} Samandar Hamroqulov. {t.footer.rights}
          </p>

          <div className="flex gap-6">
            <a href="#hero" className="text-xs md:text-sm font-bold text-textSecondary hover:text-primary transition-all flex items-center gap-2 group">
              <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
              {t.footer.backTop}
            </a>
          </div>
          
        </div>
      </div>
    </footer>
  );
}
