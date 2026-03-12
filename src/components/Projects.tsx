import { motion } from "framer-motion";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import { useLang } from "@/contexts/LangContext";

const images = [project1, project2, project3];

const Projects = () => {
  const { t } = useLang();

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <p className="text-primary text-sm font-semibold tracking-[0.15em] uppercase mb-3">{t.projects.label}</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">{t.projects.title}</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">{t.projects.subtitle}</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {t.projects.items.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }} className="group relative overflow-hidden rounded-lg shadow-brick">
              <img src={images[i]} alt={p.title} className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent flex items-end p-6">
                <h3 className="font-display font-semibold text-warm-cream text-lg">{p.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
