import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, MessageSquare, Globe, GitBranch } from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function Contact() {
  const { t } = useAppContext();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 5000);
  };

  const socialLinks = [
    { icon: <Send className="w-5 h-5" />, label: "Telegram", href: "https://t.me/xamroqulovdev", value: "@xamroqulovdev" },
    { icon: <Globe className="w-5 h-5" />, label: "Instagram", href: "https://instagram.com/xamroqulovdev", value: "@xamroqulovdev" },
    { icon: <GitBranch className="w-5 h-5" />, label: "GitHub", href: "https://github.com/SamandarHamroqulov", value: "SamandarHamroqulov" }
  ];

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-6 px-4 py-1 rounded-full bg-primary/10 border border-primary/20">
              <MessageSquare className="w-4 h-4" />
              <span>{t.contact.label}</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 text-textPrimary leading-[1.1]">
              {t.contact.title1} <br/> {t.contact.title2}
            </h2>
            <p className="text-xl text-textSecondary mb-12 max-w-md leading-relaxed">
              {t.contact.desc}
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-textSecondary hover:text-white transition-all group p-4 rounded-2xl bg-surface border border-white/5 hover:border-primary/30">
                <div className="w-12 h-12 rounded-xl bg-background border border-white/10 flex items-center justify-center group-hover:text-primary transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-xs font-bold text-primary uppercase tracking-tighter">Email</p>
                   <span className="text-lg font-medium">s4410206@gmail.com</span>
                </div>
              </div>

              {socialLinks.map((link, i) => (
                <a 
                  key={i} 
                  href={link.href} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 text-textSecondary hover:text-white transition-all group p-4 rounded-2xl bg-surface border border-white/5 hover:border-primary/30"
                >
                  <div className="w-12 h-12 rounded-xl bg-background border border-white/10 flex items-center justify-center group-hover:text-primary transition-colors">
                    {link.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-primary uppercase tracking-tighter">{link.label}</p>
                    <span className="text-lg font-medium">{link.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-surface/50 border border-white/5 p-10 md:p-12 rounded-[2.5rem] backdrop-blur-md shadow-2xl relative"
          >
            {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="h-[500px] flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-24 h-24 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mb-8 shadow-[0_0_50px_-10px_rgba(59,130,246,0.3)]">
                    <Send className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-textPrimary mb-4">{t.contact.sent}</h3>
                  <p className="text-xl text-textSecondary">{t.contact.sentDesc}</p>
                </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-3">
                  <label htmlFor="name" className="block text-sm font-bold text-textPrimary ml-1 tracking-wide">{t.contact.nameLabel}</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-background border border-white/10 rounded-2xl px-6 py-4 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium placeholder:opacity-30"
                    placeholder={t.contact.namePlace}
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="email" className="block text-sm font-bold text-textPrimary ml-1 tracking-wide">{t.contact.emailLabel}</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-background border border-white/10 rounded-2xl px-6 py-4 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium placeholder:opacity-30"
                    placeholder={t.contact.emailPlace}
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="message" className="block text-sm font-bold text-textPrimary ml-1 tracking-wide">{t.contact.msgLabel}</label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-background border border-white/10 rounded-2xl px-6 py-4 text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none font-medium placeholder:opacity-30"
                    placeholder={t.contact.msgPlace}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full relative group items-center justify-center gap-3 bg-primary text-white font-black text-lg px-8 py-5 rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_20px_40px_-15px_rgba(59,130,246,0.4)] overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {t.contact.sendBtn}
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
