import { motion } from "framer-motion";
import heroImg from "@/assets/hero-facade.jpg";
import { useLang } from "@/contexts/LangContext";

const Hero = () => {
  const { t } = useLang();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img src={heroImg} alt="Premium clinker facade" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: "easeOut" }}>
          <p className="text-warm-cream/80 text-sm font-medium tracking-[0.2em] uppercase mb-4">{t.hero.tagline}</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-warm-cream leading-tight mb-6">
            {t.hero.title1}<br />
            <span className="text-gradient-brick">{t.hero.title2}</span>
          </h1>
          <p className="text-warm-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-body">{t.hero.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#services" className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold text-base hover:bg-brick-dark transition-colors">{t.hero.cta1}</a>
            <a href="#contact" className="border border-warm-cream/30 text-warm-cream px-8 py-4 rounded-md font-semibold text-base hover:bg-warm-cream/10 transition-colors">{t.hero.cta2}</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
