import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const Contact = () => {
  const { t } = useLang();

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <p className="text-primary text-sm font-semibold tracking-[0.15em] uppercase mb-3">{t.contact.label}</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">{t.contact.title}</h2>
            <p className="text-muted-foreground text-lg">{t.contact.subtitle}</p>
          </motion.div>

          <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-5">
              <input type="text" placeholder={t.contact.name} className="w-full px-4 py-3 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 font-body" />
              <input type="email" placeholder={t.contact.email} className="w-full px-4 py-3 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 font-body" />
            </div>
            <input type="text" placeholder={t.contact.subject} className="w-full px-4 py-3 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 font-body" />
            <textarea rows={5} placeholder={t.contact.message} className="w-full px-4 py-3 rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 font-body resize-none" />
            <button type="submit" className="w-full bg-primary text-primary-foreground py-4 rounded-md font-display font-semibold text-base hover:bg-brick-dark transition-colors">{t.contact.send}</button>
          </motion.form>

          <div className="flex justify-center mt-12 text-muted-foreground text-sm">
            <a href="mailto:info@vfmbau.se" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail size={16} /> info@vfmbau.se
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
