import { ContactContent } from "@/contracts";
import { buildCvDocumentEntry } from "@/content/cv/cvMetadata";

export const contactContentDe: ContactContent = {
  kicker: "Direkter Kontakt & Unterlagen",
  title: "Kontakt aufnehmen & Offizielle Dokumente herunterladen",
  description:
    "Direkte Kommunikationskanäle, verifizierte Profile und offizielle mehrsprachige Lebenslauf-Pakete.",
  directEmail: "hassan1alshami6@gmail.com",
  directPhone: "+967 772 765 120",
  location: "Haddah, Sanaa, Jemen",
  methods: [
    {
      id: "email",
      label: "E-Mail-Adresse",
      value: "hassan1alshami6@gmail.com",
      href: "mailto:hassan1alshami6@gmail.com",
      isPrimary: true,
    },
    {
      id: "phone",
      label: "Telefonnummer",
      value: "+967 772 765 120",
      href: "tel:+967772765120",
      isPrimary: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn-Profil",
      value: "linkedin.com/in/a2sn4",
      href: "https://www.linkedin.com/in/a2sn4",
      isExternal: true,
      isPrimary: true,
    },
    {
      id: "github",
      label: "GitHub-Repositories",
      value: "github.com/a2sn2",
      href: "https://github.com/a2sn2",
      isExternal: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      value: "@a2s.n4",
      href: "https://www.instagram.com/a2s.n4",
      isExternal: true,
    },
  ],
  cvDocuments: [
    buildCvDocumentEntry("de-standard", "Lebenslauf Deutsch (Standardversion)"),
    buildCvDocumentEntry("de-ats", "Lebenslauf Deutsch (ATS-Version)"),
    buildCvDocumentEntry("en-standard", "Englischer Lebenslauf (English Curriculum Vitae — Standard)"),
    buildCvDocumentEntry("en-ats", "Englischer Lebenslauf (English Curriculum Vitae — ATS)"),
    buildCvDocumentEntry("ar-standard", "Arabischer Lebenslauf (السيرة الذاتية بالعربية — Standard)"),
    buildCvDocumentEntry("ar-ats", "Arabischer Lebenslauf (السيرة الذاتية بالعربية — ATS)"),
  ],
  referencesNote:
    "Akademische und berufliche Referenzen sind auf Anfrage verfügbar.",
};
