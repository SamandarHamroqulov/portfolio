import { Hexagon } from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function Footer() {
  const { t } = useAppContext();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-surface/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
            <Hexagon className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg tracking-tight text-textPrimary">Samandar</span>
          </div>

          <p className="text-textSecondary text-sm text-center md:text-left">
            &copy; {currentYear} Samandar. {t.footer.rights}
          </p>

          <div className="flex gap-4">
            <a href="#hero" className="text-sm font-medium text-textSecondary hover:text-white transition-colors">
              {t.footer.backTop}
            </a>
          </div>
          
        </div>
      </div>
    </footer>
  );
}
