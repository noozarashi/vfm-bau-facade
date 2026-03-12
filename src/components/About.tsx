import { motion } from "framer-motion";
import { useLang } from "@/contexts/LangContext";

const About = () => {
  const { t } = useLang();

  return (
    <section id="about" className="py-24 bg-section-warm">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-primary text-sm font-semibold tracking-[0.15em] uppercase mb-3">{t.about.label}</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">{t.about.title}</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">{t.about.p1}</p>
            <p className="text-muted-foreground text-lg leading-relaxed">{t.about.p2}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
