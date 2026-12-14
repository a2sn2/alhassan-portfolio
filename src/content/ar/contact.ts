import { ContactContent } from "@/contracts";
import { buildCvDocumentEntry } from "@/content/cv/cvMetadata";

export const contactContentAr: ContactContent = {
  kicker: "التواصل المباشر والوصول",
  title: "تواصل معي واحصل على المستندات الرسمية",
  description:
    "قنوات الاتصال المباشرة، والملفات المهنية المعتمدة، وباقات السير الذاتية الرسمية بعدة لغات وصيغ معتمدة.",
  directEmail: "hassan1alshami6@gmail.com",
  directPhone: "+967772765120",
  location: "حدة – صنعاء – اليمن",
  methods: [
    {
      id: "email",
      label: "البريد الإلكتروني المباشر",
      value: "hassan1alshami6@gmail.com",
      href: "mailto:hassan1alshami6@gmail.com",
      isPrimary: true,
    },
    {
      id: "phone",
      label: "رقم الهاتف المباشر",
      value: "+967772765120",
      href: "tel:+967772765120",
      isPrimary: true,
    },
    {
      id: "linkedin",
      label: "الملف الشخصي على LinkedIn",
      value: "linkedin.com/in/a2sn4",
      href: "https://www.linkedin.com/in/a2sn4",
      isExternal: true,
      isPrimary: true,
    },
    {
      id: "github",
      label: "مستودعات المشاريع على GitHub",
      value: "github.com/a2sn2",
      href: "https://github.com/a2sn2",
      isExternal: true,
    },
    {
      id: "instagram",
      label: "الحساب على Instagram",
      value: "@a2s.n4",
      href: "https://www.instagram.com/a2s.n4",
      isExternal: true,
    },
  ],
  cvDocuments: [
    buildCvDocumentEntry("ar-standard", "السيرة الذاتية بالعربية (النسخة العادية)"),
    buildCvDocumentEntry("ar-ats", "السيرة الذاتية بالعربية (نسخة ATS)"),
    buildCvDocumentEntry("en-standard", "السيرة الذاتية بالإنجليزية (النسخة العادية)"),
    buildCvDocumentEntry("en-ats", "السيرة الذاتية بالإنجليزية (نسخة ATS)"),
    buildCvDocumentEntry("de-standard", "السيرة الذاتية بالألمانية (النسخة العادية)"),
    buildCvDocumentEntry("de-ats", "السيرة الذاتية بالألمانية (نسخة ATS)"),
  ],
  referencesNote:
    "المراجع الأكاديمية والمهنية الرسمية من القيادات الجامعية والمشرفين الهندسيين والإداريين متاحة عند الطلب.",
};
