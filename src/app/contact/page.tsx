import React from "react";
import { SocialBrandLinks } from "@/components/brands/BrandLinks";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { contactContent, siteMetadata } from "@/content";
import { ProfileIdentityMark } from "@/components/media/ProfileIdentityMark";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/utils/cn";
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from "@/utils/metadata";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact & Official CV Downloads",
  description: contactContent.description,
  alternates: {
    canonical: `${siteMetadata.siteUrl}/contact`,
    languages: {
      en: `${siteMetadata.siteUrl}/contact`,
      ar: `${siteMetadata.siteUrl}/ar/contact`,
      de: `${siteMetadata.siteUrl}/de/contact`,
      "x-default": `${siteMetadata.siteUrl}/contact`,
    },
  },
  openGraph: {
    title: `Contact & Official CV Downloads | ${siteMetadata.author.name}`,
    description: contactContent.description,
    url: `${siteMetadata.siteUrl}/contact`,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact & Official CV Downloads | ${siteMetadata.author.name}`,
    description: contactContent.description,
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function ContactPage() {
  return (
    <div className={styles.contactPage}>
      <Container>
        {/* Page Header */}
        <Reveal>
          <header className={styles.header}>
            <div className={styles.introMarkRow}>
              <ProfileIdentityMark locale="en" />
              <div className={styles.introMeta}>
                <span className={styles.kicker}>{contactContent.kicker}</span>
                <span className={styles.signatureName}>ALHassan Baligh ALShami</span>
              </div>
            </div>
            <h1 className={styles.title}>{contactContent.title}</h1>
            <p className={styles.description}>{contactContent.description}</p>
            <div className={styles.cvQuickJumpRow}>
              <a href="#cv-downloads" className={styles.cvQuickJump}>
                <span>Jump to Official CV Downloads (EN · DE · AR)</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </header>
        </Reveal>

        {/* Channels & CV Packages Layout */}
        <div className={styles.layout}>
          {/* Direct Channels Column */}
          <Reveal delay={60} className={styles.channelsColumn}>
            <h2 className={styles.sectionTitle}>Direct Communication Channels</h2>
            <SocialBrandLinks />
            <div className={styles.channelCards}>
              {contactContent.methods.map((method) => (
                <div key={method.id} className={styles.channelItem}>
                  <a
                    href={method.href}
                    target={method.isExternal ? "_blank" : undefined}
                    rel={method.isExternal ? "noopener noreferrer" : undefined}
                    className={cn(
                      styles.channelCard,
                      method.isPrimary && styles.channelCardPrimary
                    )}
                  >
                    <div className={styles.channelText}>
                      <span className={styles.channelLabel}>{method.label}</span>
                      <span className={styles.channelValue}>{method.value}</span>
                    </div>
                    <span className={styles.channelArrow} aria-hidden="true">
                      {method.isExternal ? "↗" : "→"}
                    </span>
                  </a>
                  {method.id === "email" && (
                    <div className={styles.copyEmailAffordance}>
                      <CopyEmailButton email={method.value} variant="compact" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className={styles.noticeCard}>
              <span className={styles.noticeTitle}>Location & Time Zone</span>
              <p className={styles.noticeText}>
                Based in Sana&apos;a, Yemen (UTC+3). Available for full-time engineering
                roles, remote collaborations, and technical partnerships.
              </p>
            </div>
          </Reveal>

          {/* Official CV Downloads Column */}
          <section id="cv-downloads" tabIndex={-1} className={styles.cvColumn} aria-labelledby="heading-cv-downloads">
            <Reveal delay={100} className={styles.cvColumn}>
              <h2 id="heading-cv-downloads" className={styles.sectionTitle}>Official Multi-Language CV Packages</h2>

            <div className={styles.cvGroupContainer}>
              {/* 1. English CV Group */}
              <div className={styles.cvGroupCard}>
                <div className={styles.cvGroupHeader}>
                  <span className={styles.cvGroupTitle}>
                    <span aria-hidden="true">🇬🇧</span>
                    <span>English Curriculum Vitae</span>
                  </span>
                  <span className={styles.cvGroupBadge}>2 Editions Available</span>
                </div>
                <div className={styles.cvVariantsList}>
                  {contactContent.cvDocuments
                    .filter((d) => d.language === "English")
                    .map((doc) => {
                      const isStandard = doc.format === "Standard";
                      const title = isStandard
                        ? "Standard Curriculum Vitae (PDF)"
                        : "ATS-Optimized Curriculum Vitae (PDF)";
                      return (
                        <a
                          key={doc.filename}
                          href={doc.href}
                          download={doc.filename}
                          className={styles.cvVariantItem}
                          aria-label={`Download English ${doc.format} CV (${doc.filesize} PDF)`}
                        >
                          <div className={styles.cvVariantInfo}>
                            <span className={styles.cvVariantTitle}>{title}</span>
                            <div className={styles.cvVariantMeta}>
                              <span className={styles.cvFormatBadge}>{doc.format} PDF</span>
                              <span className={styles.cvVariantSize}>
                                <bdi>{doc.filesize}</bdi>
                              </span>
                            </div>
                          </div>
                          <div className={styles.cvDownloadAction}>
                            <span>Download PDF</span>
                            <span aria-hidden="true">↓</span>
                          </div>
                        </a>
                      );
                    })}
                </div>
              </div>

              {/* 2. German CV Group */}
              <div className={styles.cvGroupCard}>
                <div className={styles.cvGroupHeader}>
                  <span className={styles.cvGroupTitle}>
                    <span aria-hidden="true">🇩🇪</span>
                    <span>Deutscher Lebenslauf</span>
                  </span>
                  <span className={styles.cvGroupBadge}>2 Versionen</span>
                </div>
                <div className={styles.cvVariantsList}>
                  {contactContent.cvDocuments
                    .filter((d) => d.language === "German")
                    .map((doc) => {
                      const isStandard = doc.format === "Standard";
                      const title = isStandard
                        ? "Standard-Lebenslauf (PDF)"
                        : "ATS-optimierter Lebenslauf (PDF)";
                      return (
                        <a
                          key={doc.filename}
                          href={doc.href}
                          download={doc.filename}
                          className={styles.cvVariantItem}
                          aria-label={`Download German ${doc.format} CV (${doc.filesize} PDF)`}
                        >
                          <div className={styles.cvVariantInfo}>
                            <span className={styles.cvVariantTitle}>{title}</span>
                            <div className={styles.cvVariantMeta}>
                              <span className={styles.cvFormatBadge}>{doc.format} PDF</span>
                              <span className={styles.cvVariantSize}>
                                <bdi>{doc.filesize}</bdi>
                              </span>
                            </div>
                          </div>
                          <div className={styles.cvDownloadAction}>
                            <span>Download PDF</span>
                            <span aria-hidden="true">↓</span>
                          </div>
                        </a>
                      );
                    })}
                </div>
              </div>

              {/* 3. Arabic CV Group */}
              <div className={styles.cvGroupCard}>
                <div className={styles.cvGroupHeader}>
                  <span className={styles.cvGroupTitle}>
                    <span aria-hidden="true">🇾🇪</span>
                    <span>السيرة الذاتية باللغة العربية</span>
                  </span>
                  <span className={styles.cvGroupBadge}>نسختان متاحتان</span>
                </div>
                <div className={styles.cvVariantsList}>
                  {contactContent.cvDocuments
                    .filter((d) => d.language === "Arabic")
                    .map((doc) => {
                      const isStandard = doc.format === "Standard";
                      const title = isStandard
                        ? "السيرة الذاتية القياسية (PDF)"
                        : "سيرة ذاتية متوافقة مع ATS (PDF)";
                      return (
                        <a
                          key={doc.filename}
                          href={doc.href}
                          download={doc.filename}
                          className={styles.cvVariantItem}
                          aria-label={`Download Arabic ${doc.format} CV (${doc.filesize} PDF)`}
                        >
                          <div className={styles.cvVariantInfo}>
                            <span className={styles.cvVariantTitle}>{title}</span>
                            <div className={styles.cvVariantMeta}>
                              <span className={styles.cvFormatBadge}>{doc.format} PDF</span>
                              <span className={styles.cvVariantSize}>
                                <bdi>{doc.filesize}</bdi>
                              </span>
                            </div>
                          </div>
                          <div className={styles.cvDownloadAction}>
                            <span>Download PDF</span>
                            <span aria-hidden="true">↓</span>
                          </div>
                        </a>
                      );
                    })}
                </div>
              </div>
            </div>

            <div className={styles.noticeCard}>
              <span className={styles.noticeTitle}>References Policy</span>
              <p className={styles.noticeText}>{contactContent.referencesNote}</p>
            </div>
            </Reveal>
          </section>
        </div>
      </Container>

    </div>
  );
}
