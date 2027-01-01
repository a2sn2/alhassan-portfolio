import React from "react";
import { BrandLink } from "@/components/brands/BrandLinks";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { aboutContentDe } from "@/content/de/about";
import { siteMetadataDe } from "@/content/de/siteMetadata";
import { ProfileIdentityMark } from "@/components/media/ProfileIdentityMark";
import { Reveal } from "@/components/ui/Reveal";
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from "@/utils/metadata";
import styles from "../../about/about.module.css";

export const metadata: Metadata = {
  title: "Über mich — Werdegang & Profil",
  description: aboutContentDe.description,
  alternates: {
    canonical: "/de/about",
    languages: {
      en: "/about",
      ar: "/ar/about",
      de: "/de/about",
      "x-default": "/about",
    },
  },
  openGraph: {
    title: "Über mich — Werdegang & Profil | ALHassan Baligh ALShami",
    description: aboutContentDe.description,
    url: "/de/about",
    locale: siteMetadataDe.locale,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Über mich — Werdegang & Profil | ALHassan Baligh ALShami",
    description: aboutContentDe.description,
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function GermanAboutPage() {
  return (
    <div className={styles.aboutPage}>
      <Container>
        {/* Page Header */}
        <Reveal>
          <header className={styles.header}>
            <div className={styles.heroGrid}>
              <div className={styles.heroContent}>
                <div className={styles.identityKickerGroup}>
                  <span className={styles.kicker}>{aboutContentDe.kicker}</span>
                  <span className={styles.signatureName}>ALHassan Baligh ALShami</span>
                </div>
                <h1 className={styles.title}>{aboutContentDe.title}</h1>
                <p className={styles.description}>{aboutContentDe.description}</p>
              </div>
              <div className={styles.heroPortraitWrap}>
                <ProfileIdentityMark locale="de" variant="editorial" priority />
              </div>
            </div>
          </header>
        </Reveal>

        {/* 1. Professional Story & Practice Focus */}
        <div className={styles.narrativeLayout} style={{ marginTop: "var(--space-10)" }}>
          {/* Main Editorial Story */}
          <Reveal delay={60} className={styles.storyColumn}>
            {aboutContentDe.paragraphs.map((para, index) => {
              const editorialChapters = [
                "01 / Ingenieuransatz",
                "02 / Systeme & Operative Leitung",
                "03 / Technologische Breite",
              ];
              return (
                <div key={index} className={styles.storyBlock}>
                  {editorialChapters[index] && (
                    <h2 className={styles.storyHeading}>{editorialChapters[index]}</h2>
                  )}
                  <p className={styles.storyParagraph}>{para}</p>
                </div>
              );
            })}
            <div className={styles.storyEvidenceCue}>
              <span>Belegende Nachweise:</span>
              <Link href="/de/projects" className={styles.storyCueLink}>
                <span>17 Projekte ansehen</span>
                <span aria-hidden="true">→</span>
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/de/capabilities" className={styles.storyCueLink}>
                <span>Kompetenzen &amp; Zertifikate</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          {/* Core Specializations & Practice Focus Sidebar */}
          <Reveal delay={100} className={styles.sidebarColumn}>
            <div className={styles.specializationsCard}>
              <div className={styles.specializationsHeader}>
                <span className={styles.cardKicker}>Berufliche Praxis</span>
                <h2 className={styles.specializationsTitle}>Ingenieurschwerpunkte</h2>
              </div>
              <div className={styles.specList}>
                {aboutContentDe.specializations?.map((spec) => (
                  <div key={spec.domain} className={styles.specItem}>
                    <span className={styles.specDomain}>{spec.domain}</span>
                    <span className={styles.specContext}>{spec.roleOrContext}</span>
                    <p className={styles.specDesc}>{spec.description}</p>
                  </div>
                ))}
              </div>
              <Link href="/de/experience" className={styles.experienceLink}>
                <span>Berufserfahrung ansehen</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* 2. Engineering Practice & Methods — Meine Arbeitsweise */}
        <Reveal delay={80}>
          <section className={styles.principlesSection} aria-labelledby="heading-principles">
            <div className={styles.sectionHeader}>
              <span className={styles.cardKicker}>Ingenieurpraxis & Methoden</span>
              <h2 id="heading-principles" className={styles.sectionTitle}>
                Meine Arbeitsweise
              </h2>
            </div>
            <div className={styles.principlesGrid}>
              {aboutContentDe.principles.map((principle) => (
                <div key={principle.title} className={styles.principleCard}>
                  <h3 className={styles.principleTitle}>{principle.title}</h3>
                  <p className={styles.principleDesc}>{principle.description}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 3. Areas of Interest & Broader Pursuits — Interessengebiete */}
        {aboutContentDe.interests && aboutContentDe.interests.length > 0 && (
          <Reveal delay={100}>
            <section className={styles.interestsSection} aria-labelledby="heading-interests">
              <div className={styles.sectionHeader}>
                <span className={styles.cardKicker}>Fachliche & Persönliche Schwerpunkte</span>
                <h2 id="heading-interests" className={styles.sectionTitle}>
                  Interessengebiete
                </h2>
              </div>
              <div className={styles.interestsGrid}>
                {aboutContentDe.interests.map((interest) => (
                  <div key={interest.id} className={styles.interestCard}>
                    <div className={styles.interestHeader}>
                      <span className={styles.interestCategory}>Schwerpunkt {interest.category}</span>
                    </div>
                    <p className={styles.interestSummary}>{interest.summary}</p>
                    <div className={styles.interestChips}>
                      {interest.items.map((item) => (
                        <span key={item} className={styles.interestChip}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* 4. Academic Foundation & Communication */}
        <Reveal delay={120}>
          <section className={styles.foundationSection} aria-labelledby="heading-foundation">
            <div className={styles.sectionHeader}>
              <span className={styles.cardKicker}>Ausbildung & Sprachkompetenzen</span>
              <h2 id="heading-foundation" className={styles.sectionTitle}>
                Akademisches Fundament & Kommunikation
              </h2>
            </div>
            <div className={styles.foundationGrid}>
              {/* Education Card */}
              <div className={styles.educationCard}>
                <BrandLink id="twintech" locale="de" />
                <span className={styles.cardKicker}>Akademische Grundlagen</span>
                <h3 className={styles.degreeTitle}>{aboutContentDe.education.degree}</h3>
                <div className={styles.institutionMeta}>
                  <strong>{aboutContentDe.education.institution}</strong>
                  <div>
                    {aboutContentDe.education.period} · {aboutContentDe.education.location}
                  </div>
                </div>

                <div className={styles.thesisBlock}>
                  <span className={styles.thesisLabel}>Abschlussarbeit & Forschung: </span>
                  <span>{aboutContentDe.education.thesisTitle}</span>
                  <p style={{ marginTop: "var(--space-2)", margin: 0 }}>
                    {aboutContentDe.education.thesisDescription}
                  </p>
                  {aboutContentDe.education.repositoryNote && (
                    <p
                      style={{
                        marginTop: "var(--space-2)",
                        fontSize: "var(--text-xs)",
                        color: "var(--color-text-secondary)",
                        fontStyle: "italic",
                      }}
                    >
                      {aboutContentDe.education.repositoryNote}
                    </p>
                  )}
                </div>
              </div>

              {/* Verified Languages */}
              <div className={styles.languagesCard}>
                <span className={styles.cardKicker}>Sprachen & Kommunikation</span>
                <div className={styles.langList}>
                  {aboutContentDe.languages.map((lang) => (
                    <div key={lang.language} className={styles.langItem}>
                      <div className={styles.langHeader}>
                        <span className={styles.langName}>{lang.language}</span>
                        <span className={styles.langLevel}>{lang.level}</span>
                      </div>
                      {lang.proficiency && lang.proficiency !== lang.level && (
                        <p className={styles.langDesc}>{lang.proficiency}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 5. References Policy */}
        <Reveal delay={140}>
          <div className={styles.referencesBanner} style={{ marginTop: "var(--space-10)" }}>
            <p className={styles.refText}>{aboutContentDe.referencesNote}</p>
            <Link href="/de/contact" className={styles.contactCta}>
              <span>Offizielle Referenzen anfordern</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
