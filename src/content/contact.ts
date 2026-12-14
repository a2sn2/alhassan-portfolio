import { ContactContent } from "@/contracts";
import { buildCvDocumentEntry } from "@/content/cv/cvMetadata";

export const contactContent: ContactContent = {
  kicker: "Direct Communication & Access",
  title: "Get in Touch & Access Official Documents",
  description:
    "Direct contact channels, verified professional profiles, and official multi-language curriculum vitae packages.",
  directEmail: "hassan1alshami6@gmail.com",
  directPhone: "+967 772 765 120",
  location: "Haddah, Sana'a, Yemen",
  methods: [
    {
      id: "email",
      label: "Direct Email",
      value: "hassan1alshami6@gmail.com",
      href: "mailto:hassan1alshami6@gmail.com",
      isPrimary: true,
    },
    {
      id: "phone",
      label: "Direct Phone",
      value: "+967 772 765 120",
      href: "tel:+967772765120",
      isPrimary: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn Profile",
      value: "linkedin.com/in/a2sn4",
      href: "https://www.linkedin.com/in/a2sn4",
      isExternal: true,
      isPrimary: true,
    },
    {
      id: "github",
      label: "GitHub Repositories",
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
    buildCvDocumentEntry("en-standard", "English Curriculum Vitae (Standard)"),
    buildCvDocumentEntry("en-ats", "English Curriculum Vitae (ATS-Optimized)"),
    buildCvDocumentEntry("de-standard", "Lebenslauf Deutsch (Standardversion)"),
    buildCvDocumentEntry("de-ats", "Lebenslauf Deutsch (ATS-Version)"),
    buildCvDocumentEntry("ar-standard", "السيرة الذاتية بالعربية (النسخة العادية)"),
    buildCvDocumentEntry("ar-ats", "السيرة الذاتية بالعربية (نسخة ATS)"),
  ],
  referencesNote:
    "Formal academic and industry references from university department chairs, engineering supervisors, and executive directors are available upon request.",
};
