"use client";
import { usePathname } from "next/navigation";
import styles from "./Footer.module.css";
import { Container } from "@/components/ui/Container";
import { identityContent } from "@/content";
import { identityContentAr } from "@/content/ar";
import { identityContentDe } from "@/content/de";
export function Footer() {
  const pathname = usePathname();
  const isGerman = pathname === "/de" || pathname.startsWith("/de/");
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const identity = isGerman ? identityContentDe : isArabic ? identityContentAr : identityContent;
  return <footer className={styles.footer} role="contentinfo"><Container><small className={styles.copyright}>{isGerman ? `© 2026 ${identity.fullName}. Alle Rechte vorbehalten.` : isArabic ? `© 2026 ${identity.fullName}. جميع الحقوق محفوظة.` : `© 2026 ${identity.fullName}. All rights reserved.`}</small></Container></footer>;
}
