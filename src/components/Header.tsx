import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/vfm-logo.png";
import { useLang } from "@/contexts/LangContext";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLang();

  const navItems = [
    { label: t.nav.services, href: "#services" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <a href="#" className="flex items-center gap-3">
          <img src={logo} alt="VFM BAU Logo" className="h-10 w-auto" />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}

          <div className="flex items-center gap-1 border border-border rounded-md overflow-hidden text-sm">
            <button
              onClick={() => setLang("de")}
              className={`px-3 py-1.5 font-medium transition-colors ${lang === "de" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              DE
            </button>
            <button
              onClick={() => setLang("it")}
              className={`px-3 py-1.5 font-medium transition-colors ${lang === "it" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              IT
            </button>
          </div>

          <a
            href="#contact"
            className="bg-primary text-primary-foreground px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-brick-dark transition-colors"
          >
            {t.nav.cta}
          </a>
        </nav>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-background border-t border-border px-6 py-4 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block text-sm font-medium text-muted-foreground hover:text-primary"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="flex gap-2 py-2">
            <button onClick={() => setLang("de")} className={`px-3 py-1.5 rounded text-sm font-medium ${lang === "de" ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground"}`}>DE</button>
            <button onClick={() => setLang("it")} className={`px-3 py-1.5 rounded text-sm font-medium ${lang === "it" ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground"}`}>IT</button>
          </div>
          <a
            href="#contact"
            className="block bg-primary text-primary-foreground px-5 py-2.5 rounded-md text-sm font-semibold text-center"
            onClick={() => setMenuOpen(false)}
          >
            {t.nav.cta}
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
