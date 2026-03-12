import { motion } from "framer-motion";
import { Building2, Layers, SquareStack, ShieldCheck } from "lucide-react";
import brickDetail from "@/assets/brick-detail.jpg";
import { useLang } from "@/contexts/LangContext";

const icons = [Building2, Layers, SquareStack, ShieldCheck];

const Services = () => {
  const { t } = useLang();

  return (
    <section id="services" className="py-24 bg-section-warm">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <p className="text-primary text-sm font-semibold tracking-[0.15em] uppercase mb-3">{t.services.label}</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">{t.services.title}</h2>
              <p className="text-muted-foreground text-lg mb-10">{t.services.subtitle}</p>
            </motion.div>
            <div className="grid sm:grid-cols-2 gap-6">
              {t.services.items.map((s, i) => {
                const Icon = icons[i];
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-background rounded-lg p-6 shadow-brick border border-border">
                    <Icon className="text-primary mb-3" size={28} />
                    <h3 className="font-display font-semibold text-foreground mb-2">{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="hidden lg:block">
            <img src={brickDetail} alt="Premium clinker texture" className="rounded-lg shadow-brick w-full h-[600px] object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
