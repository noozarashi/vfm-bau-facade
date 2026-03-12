import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "de" | "it";

interface Translations {
  nav: { services: string; projects: string; about: string; contact: string; cta: string };
  hero: { tagline: string; title1: string; title2: string; subtitle: string; cta1: string; cta2: string };
  services: {
    label: string; title: string; subtitle: string;
    items: { title: string; desc: string }[];
  };
  projects: { label: string; title: string; subtitle: string; items: { title: string }[] };
  about: { label: string; title: string; p1: string; p2: string };
  contact: { label: string; title: string; subtitle: string; name: string; email: string; subject: string; message: string; send: string };
  footer: { rights: string; tagline: string };
}

const de: Translations = {
  nav: { services: "Leistungen", projects: "Projekte", about: "Über uns", contact: "Kontakt", cta: "Anfrage senden" },
  hero: {
    tagline: "Klinker-Spezialist",
    title1: "Hochwertige",
    title2: "Klinkerlösungen",
    subtitle: "VFM BAU UG — Ihr Partner für erstklassige Klinkerprodukte. Wir liefern Qualität, die Bestand hat.",
    cta1: "Unsere Leistungen",
    cta2: "Kontakt aufnehmen",
  },
  services: {
    label: "Leistungen",
    title: "Klinker, der Bestand hat",
    subtitle: "Von der Beratung über die Materialauswahl bis hin zur termingerechten Lieferung — wir stehen für Qualität und Zuverlässigkeit.",
    items: [
      { title: "Fassadenklinker", desc: "Hochwertige Klinker für Neubau und Sanierung — langlebig, witterungsbeständig und ästhetisch ansprechend." },
      { title: "Klinkerriemchen", desc: "Schlanke Klinkerriemchen für die Fassadenverkleidung — vielseitig einsetzbar und einfach zu verarbeiten." },
      { title: "Pflasterklinker", desc: "Robuste Pflasterklinker für Einfahrten, Terrassen und Wege — belastbar und formschön." },
      { title: "Qualitätsgarantie", desc: "Alle Produkte erfüllen europäische Normen und werden auf höchste Qualitätsstandards geprüft." },
    ],
  },
  projects: {
    label: "Referenzen",
    title: "Unsere Projekte",
    subtitle: "Ein Auszug aus realisierten Projekten mit unseren Klinkerprodukten.",
    items: [{ title: "Wohngebäude" }, { title: "Geschäftsgebäude" }, { title: "Privathaus" }],
  },
  about: {
    label: "Über uns",
    title: "VFM BAU UG (haftungsbeschränkt)",
    p1: "Wir sind ein spezialisiertes Unternehmen für Klinkerprodukte. Unser Team verbindet langjährige Erfahrung mit einem Auge für Ästhetik, um für jedes Bauprojekt die passende Lösung zu finden.",
    p2: "Von der Beratung über die Materialauswahl bis hin zur termingerechten Lieferung — wir stehen für Qualität, Verlässlichkeit und persönlichen Service.",
  },
  contact: {
    label: "Kontakt",
    title: "Sprechen Sie uns an",
    subtitle: "Haben Sie ein Projekt oder eine Frage? Wir freuen uns auf Ihre Nachricht.",
    name: "Name",
    email: "E-Mail",
    subject: "Betreff",
    message: "Ihre Nachricht",
    send: "Nachricht senden",
  },
  footer: { rights: "Alle Rechte vorbehalten.", tagline: "Klinker-Spezialist" },
};

const it: Translations = {
  nav: { services: "Servizi", projects: "Progetti", about: "Chi siamo", contact: "Contatto", cta: "Richiesta" },
  hero: {
    tagline: "Specialisti in clinker",
    title1: "Soluzioni di",
    title2: "Clinker Premium",
    subtitle: "VFM BAU UG — Il vostro partner per prodotti in clinker di prima qualità. Forniamo qualità che dura nel tempo.",
    cta1: "I nostri servizi",
    cta2: "Contattaci",
  },
  services: {
    label: "Servizi",
    title: "Clinker che dura nel tempo",
    subtitle: "Dalla consulenza alla selezione dei materiali fino alla consegna puntuale — siamo sinonimo di qualità e affidabilità.",
    items: [
      { title: "Clinker per facciate", desc: "Clinker di alta qualità per nuove costruzioni e ristrutturazioni — durevole, resistente alle intemperie ed esteticamente accattivante." },
      { title: "Listelli in clinker", desc: "Listelli sottili in clinker per il rivestimento delle facciate — versatili e facili da posare." },
      { title: "Clinker per pavimentazione", desc: "Clinker robusto per vialetti, terrazze e percorsi — resistente e di bell'aspetto." },
      { title: "Garanzia di qualità", desc: "Tutti i prodotti soddisfano le norme europee e vengono testati secondo i più alti standard qualitativi." },
    ],
  },
  projects: {
    label: "Referenze",
    title: "I nostri progetti",
    subtitle: "Una selezione di progetti realizzati con i nostri prodotti in clinker.",
    items: [{ title: "Edificio residenziale" }, { title: "Edificio commerciale" }, { title: "Casa privata" }],
  },
  about: {
    label: "Chi siamo",
    title: "VFM BAU UG (haftungsbeschränkt)",
    p1: "Siamo un'azienda specializzata in prodotti in clinker. Il nostro team unisce anni di esperienza con un occhio attento all'estetica, per trovare la soluzione giusta per ogni progetto edile.",
    p2: "Dalla consulenza alla selezione dei materiali fino alla consegna puntuale — siamo sinonimo di qualità, affidabilità e servizio personalizzato.",
  },
  contact: {
    label: "Contatto",
    title: "Contattateci",
    subtitle: "Avete un progetto o una domanda? Saremo lieti di ricevere il vostro messaggio.",
    name: "Nome",
    email: "E-Mail",
    subject: "Oggetto",
    message: "Il vostro messaggio",
    send: "Invia messaggio",
  },
  footer: { rights: "Tutti i diritti riservati.", tagline: "Specialisti in clinker" },
};

const translations = { de, it };

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LangContext = createContext<LangContextType>({ lang: "de", setLang: () => {}, t: de });

export const useLang = () => useContext(LangContext);

export const LangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("de");
  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
};
