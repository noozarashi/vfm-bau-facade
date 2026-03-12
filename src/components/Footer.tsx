import logo from "@/assets/vfm-logo.png";
import { useLang } from "@/contexts/LangContext";

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className="bg-charcoal py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="VFM BAU Logo" className="h-8 w-auto brightness-200" />
          </div>
          <div className="text-center md:text-right">
            <p className="text-warm-cream/60 text-sm">
              © {new Date().getFullYear()} VFM BAU UG (haftungsbeschränkt). {t.footer.rights}
            </p>
            <p className="text-warm-cream/40 text-xs mt-1">{t.footer.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
