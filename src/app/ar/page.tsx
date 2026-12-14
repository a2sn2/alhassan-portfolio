import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { HeroSection } from "@/components/sections/HeroSection";
import { Badge } from "@/components/ui/Badge";
import {
  identityContentAr,
  projectItemsAr,
  experienceContentAr,
  skillsContentAr,
  credentialsContentAr,
  proofContentAr,
} from "@/content/ar";
import { jaibExperienceJourney } from "@/content";
import { ProofSection } from "@/components/sections/ProofSection";
import { FlagshipBlueprint } from "@/components/projects/FlagshipBlueprint";
import { BidiText } from "@/components/ui/BidiText";
import { getSkillGroupAnchor } from "@/utils/skills";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/utils/cn";
import styles from "../home.module.css";

const domainEvidenceMapAr: Record<
  string,
  { label: string; links: Array<{ title: string; href: string }> }
> = {
  "skills-programming": {
    label: "إثبات موثّق:",
    links: [
      { title: "FoundationKit (.NET 10)", href: "/ar/projects/foundationkit-dotnet" },
      { title: "ROBOCAM Controller", href: "/ar/projects/robocam-controller" },
    ],
  },
  "skills-data": {
    label: "إثبات موثّق:",
    links: [
      { title: "التعرف اللحظي على الأجسام", href: "/ar/projects/real-time-object-detection" },
      { title: "FoundationKit (EF Core / SQL)", href: "/ar/projects/foundationkit-dotnet" },
    ],
  },
  "skills-systems": {
    label: "إثبات موثّق:",
    links: [
      { title: "بوابة MikroTik Hotspot (RouterOS و RADIUS)", href: "/ar/projects/mikrotik-hotspot-portal" },
    ],
  },
  "skills-automation": {
    label: "إثبات موثّق:",
    links: [
      { title: "تحليلات محطات الضخ وتليمترية PLC", href: "/ar/projects/pump-station-analytics" },
    ],
  },
  "skills-qa": {
    label: "إثبات موثّق:",
    links: [
      { title: "ضمان جودة Asaas AI", href: "/ar/experience#asaas-ai-qa" },
      { title: "عمليات جيب المالية", href: "/ar/experience#ahd-financial-deputy" },
    ],
  },
};

export default function ArabicHomePage() {
  const featuredProjects = projectItemsAr.filter(
    (p) => p.presentationTier === "featured"
  );
  const flagshipProject =
    featuredProjects.find((p) => p.id === "foundationkit-dotnet") ||
    featuredProjects[0];
  const supportingProjects = featuredProjects.filter(
    (p) => p.id !== flagshipProject?.id
  );
  const asaasRole = experienceContentAr.items.find((i) => i.id === "asaas-ai-qa");
  const foundationRole = experienceContentAr.items.find(
    (i) => i.id === "water-sanitation-corp"
  );

  return (
    <div className={styles.homeWrapper}>
      {/* 1. Hero with Verified Identity & Positioning */}
      <HeroSection content={identityContentAr} locale="ar" />

      {/* 2. Featured Projects Preview */}
      <section className={styles.previewSection} aria-labelledby="heading-featured-work">
        <Container>
          <div className={styles.sectionHeader}>
            <div className={styles.headerTextGroup}>
              <span className={styles.kicker}>أعمال هندسية مختارة</span>
              <h2 id="heading-featured-work" className={styles.heading}>
                مشاريع تقنية وأنظمة منتقاة
              </h2>
            </div>
            <Link href="/ar/projects" className={styles.viewAllLink}>
              <span>{`عرض جميع المشاريع (${projectItemsAr.length} مشروعاً)`}</span>
              <span aria-hidden="true">←</span>
            </Link>
          </div>

          <div className={styles.featuredShowcaseWrap}>
            {/* Flagship Engineering Showcase */}
            {flagshipProject && (
              <Reveal as="article" delay={0} className={styles.flagshipShowcase}>
                <div className={styles.flagshipContent}>
                  <div className={styles.cardHeader}>
                    <Badge variant="category">{flagshipProject.category}</Badge>
                    <Badge variant="tech">قيد المعاينة · .NET 10</Badge>
                  </div>

                  <h3 className={styles.flagshipTitle}>
                    <BidiText text={flagshipProject.title} locale="ar" />
                  </h3>
                  <p className={styles.flagshipTagline}>
                    <BidiText text={flagshipProject.tagline} locale="ar" />
                  </p>

                  {flagshipProject.result && (
                    <div className={styles.projectSnippet}>
                      <strong>النتيجة المعتمدة:</strong> <BidiText text={flagshipProject.result} locale="ar" />
                    </div>
                  )}

                  {flagshipProject.implementationHighlights && (
                    <ul className={styles.flagshipHighlights}>
                      {flagshipProject.implementationHighlights.slice(0, 3).map((hl, i) => (
                        <li key={i} className={styles.flagshipHighlightItem}>
                          <span className={styles.flagshipHighlightBullet} aria-hidden="true">▸</span>
                          <span><BidiText text={hl} locale="ar" /></span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className={styles.techPills}>
                    {flagshipProject.technologies.map((tech) => (
                      <span key={tech} className={styles.techPill}>
                        <bdi>{tech}</bdi>
                      </span>
                    ))}
                  </div>

                  <div className={styles.flagshipFooter}>
                    <Link
                      href={`/ar/projects/${flagshipProject.slug}`}
                      className={styles.flagshipCta}
                      aria-label={`استكشف الهندسة ودراسة الحالة لمشروع ${flagshipProject.title}`}
                    >
                      <span>استكشف البنية الهندسية ودراسة الحالة</span>
                      <span aria-hidden="true">←</span>
                    </Link>
                  </div>
                </div>

                <div className={styles.flagshipVisual}>
                  <FlagshipBlueprint
                    locale="ar"
                    variant="preview"
                    caseStudyHref={`/ar/projects/${flagshipProject.slug}`}
                  />
                </div>
              </Reveal>
            )}

            {/* Supporting Engineering Work */}
            <div className={styles.supportingSection}>
              <div className={styles.supportingHeader}>
                <span className={styles.supportingKicker}>أعمال ومشاريع هندسية داعمة</span>
                <span className={styles.supportingSub}>[ 02 — 04 ]</span>
              </div>

              <div className={styles.supportingProjectsGrid}>
                {supportingProjects.map((project, index) => (
                  <Reveal
                    as="article"
                    key={project.id}
                    delay={(index + 1) * 60}
                    className={styles.projectCard}
                  >
                    <div className={styles.cardHeader}>
                      <Badge variant="category">{project.category}</Badge>
                      {project.badge && (
                        <Badge variant="tech">{project.badge}</Badge>
                      )}
                    </div>

                    <h3 className={styles.projectTitle}>
                      <BidiText text={project.title} locale="ar" />
                    </h3>
                    <p className={styles.projectTagline}>
                      <BidiText text={project.tagline} locale="ar" />
                    </p>

                    {project.result && (
                      <div className={styles.projectSnippet}>
                        <strong>النتيجة:</strong> {project.result}
                      </div>
                    )}

                    <div className={styles.techPills}>
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className={styles.techPill}>
                          <bdi>{tech}</bdi>
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className={styles.techPill}>
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <div className={styles.cardFooter}>
                      <Link
                        href={`/ar/projects/${project.slug}`}
                        className={styles.caseStudyLink}
                        aria-label={`اقرأ تفاصيل مشروع ${project.title}`}
                      >
                        <span>استكشف دراسة الحالة</span>
                        <span aria-hidden="true">←</span>
                      </Link>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Experience & Operational Journey Snapshot */}
      <section className={styles.previewSectionAlternate} aria-labelledby="heading-experience-snapshot">
        <Container>
          <div className={styles.sectionHeader}>
            <div className={styles.headerTextGroup}>
              <span className={styles.kicker}>المسار والخبرات العملية</span>
              <h2 id="heading-experience-snapshot" className={styles.heading}>
                أبرز المحطات التشغيلية والقيادية
              </h2>
            </div>
            <Link href="/ar/experience" className={styles.viewAllLink}>
              <span>استكشف المسار الزمني التفاعلي</span>
              <span aria-hidden="true">←</span>
            </Link>
          </div>

          <div className={styles.experienceCards}>
            {/* A. Current QA / company leadership context */}
            {asaasRole && (
              <Reveal delay={0} className={styles.experienceCard}>
                <div className={styles.roleHeader}>
                  <span className={styles.roleCompany}>{asaasRole.company}</span>
                  <span className={styles.rolePeriod}>
                    <bdi dir="ltr">{asaasRole.period}</bdi>
                  </span>
                </div>
                <h3 className={styles.roleTitle}>{asaasRole.role}</h3>
                <p className={styles.roleDesc}>{asaasRole.description}</p>
                <div className={styles.techPills}>
                  {asaasRole.technologies.map((t) => (
                    <span key={t} className={styles.techPill}>
                      <bdi>{t}</bdi>
                    </span>
                  ))}
                </div>
              </Reveal>
            )}

            {/* B. Jaib Wallet Career Progression Editorial Feature */}
            <Reveal
              delay={50}
              className={cn(styles.experienceCard, styles.progressionHighlightCard)}
            >
              <div className={styles.roleHeader}>
                <span className={styles.roleCompany}>
                  {jaibExperienceJourney.organization.ar}
                </span>
                <span className={styles.progressionBadge}>
                  {jaibExperienceJourney.label.ar}
                </span>
              </div>

              <div className={styles.progressionTimelineBar}>
                <span className={styles.progressionDateStart}>
                  <bdi dir="ltr">سبتمبر 2025</bdi>
                </span>
                <div className={styles.progressionBarLine} aria-hidden="true">
                  <span className={styles.progressionBarDot} />
                  <span className={styles.progressionBarTrack} />
                  <span
                    className={cn(
                      styles.progressionBarDot,
                      styles.progressionBarDotCurrent
                    )}
                  />
                </div>
                <span className={styles.progressionDateEnd}>
                  <bdi dir="ltr">الآن</bdi>
                </span>
              </div>

              <div className={styles.homeProgressionStepper}>
                <div className={styles.homeStepperLine} aria-hidden="true" />
                <div className={styles.homeStagesList}>
                  {jaibExperienceJourney.stages.map((stage) => {
                    const roleItem = experienceContentAr.items.find(
                      (i) => i.id === stage.roleId
                    );
                    return (
                      <div
                        key={stage.roleId}
                        className={cn(
                          styles.homeStageItem,
                          stage.isCurrent && styles.homeStageItemCurrent
                        )}
                      >
                        <span
                          className={cn(
                            styles.homeStageDot,
                            stage.isCurrent && styles.homeStageDotCurrent
                          )}
                          aria-hidden="true"
                        />
                        <span className={styles.homeStageNum}>
                          {stage.stageNumber}
                        </span>
                        <span className={styles.homeStageTitle}>
                          {roleItem ? roleItem.role : stage.shortTitle.ar}
                        </span>
                        {stage.isCurrent && (
                          <span className={styles.homeStageCurrentTag}>
                            {jaibExperienceJourney.currentBadge.ar}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className={styles.progressionSummary}>
                {jaibExperienceJourney.summary.ar}
              </p>

              <div className={styles.progressionCtaWrap}>
                <Link
                  href="/ar/experience#ahd-financial-deputy"
                  className={styles.progressionCtaLink}
                >
                  <span>{jaibExperienceJourney.cta.ar}</span>
                  <span aria-hidden="true">←</span>
                </Link>
              </div>
            </Reveal>

            {/* C. Earlier Engineering Foundation */}
            {foundationRole && (
              <Reveal delay={100} className={styles.experienceCard}>
                <div className={styles.roleHeader}>
                  <span className={styles.roleCompany}>
                    {foundationRole.company}
                  </span>
                  <span className={styles.rolePeriod}>
                    <bdi dir="ltr">{foundationRole.period}</bdi>
                  </span>
                </div>
                <h3 className={styles.roleTitle}>{foundationRole.role}</h3>
                <p className={styles.roleDesc}>{foundationRole.description}</p>
                <div className={styles.techPills}>
                  {foundationRole.technologies.map((t) => (
                    <span key={t} className={styles.techPill}>
                      <bdi>{t}</bdi>
                    </span>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </Container>
      </section>

      {/* 4. Capabilities & Credentials Overview */}
      <section className={styles.previewSection} aria-labelledby="heading-capabilities-preview">
        <Container>
          <div className={styles.sectionHeader}>
            <div className={styles.headerTextGroup}>
              <span className={styles.kicker}>المهارات والإثباتات المعتمدة</span>
              <h2 id="heading-capabilities-preview" className={styles.heading}>
                القدرات التقنية ومصفوفة الكفاءات
              </h2>
            </div>
            <Link href="/ar/capabilities" className={styles.viewAllLink}>
              <span>المصفوفة الكاملة للقدرات</span>
              <span aria-hidden="true">←</span>
            </Link>
          </div>

          {/* 5 Official Capability Groups */}
          <div className={styles.capabilitiesDomainsGrid}>
            {skillsContentAr.groups.map((group, index) => {
              const anchor = getSkillGroupAnchor(group, index);
              const cardClass = `${styles.domainCard} ${styles[`domainCard${index + 1}`] || ""}`.trim();
              const displaySkills = group.skills.slice(0, 5);
              const evidence = group.id ? domainEvidenceMapAr[group.id] : undefined;

              return (
                <Reveal key={group.category} delay={index * 40} className={cardClass}>
                  <div className={styles.domainTop}>
                    <h3 className={styles.domainTitle}>{group.category}</h3>
                    <p className={styles.domainDesc}>{group.description}</p>
                    <div className={styles.domainTechPills}>
                      {displaySkills.map((s) => (
                        <span key={s} className={styles.domainTechPill}>
                          {s}
                        </span>
                      ))}
                    </div>

                    {evidence && (
                      <div className={styles.domainEvidenceRow}>
                        <span className={styles.domainEvidenceLabel}>{evidence.label}</span>
                        <div className={styles.domainEvidenceLinks}>
                          {evidence.links.map((item, linkIdx) => (
                            <React.Fragment key={item.href}>
                              {linkIdx > 0 && (
                                <span className={styles.domainEvidenceSep} aria-hidden="true">·</span>
                              )}
                              <Link href={item.href} className={styles.domainEvidenceLink}>
                                <span><BidiText text={item.title} locale="ar" /></span>
                                <span aria-hidden="true">←</span>
                              </Link>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <Link
                    href={`/ar/capabilities#${anchor}`}
                    className={styles.domainDetailLink}
                    aria-label={`استكشاف تفاصيل ${group.category}`}
                  >
                    <span>استكشاف تفاصيل المجال</span>
                    <span aria-hidden="true">←</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          {/* Secondary Credentials & Community Bar */}
          <div className={styles.credentialsEvidenceBar}>
            <Reveal delay={200} className={styles.credHighlightCard}>
              <div className={styles.credHeaderGroup}>
                <span className={styles.credKicker}>التأهيل التخصصي</span>
                <h3 className={styles.credTitle}>
                  {credentialsContentAr.certifications.length} شهادة ودورة تدريبية
                </h3>
                <p className={styles.credDesc}>{credentialsContentAr.overviewText}</p>
              </div>
              <Link
                href="/ar/capabilities#heading-certs"
                className={styles.credActionLink}
                aria-label="عرض جميع الشهادات والبرامج التدريبية في مصفوفة القدرات"
              >
                <span>عرض سجل الشهادات والدورات ({credentialsContentAr.certifications.length})</span>
                <span aria-hidden="true">←</span>
              </Link>
            </Reveal>

            <Reveal delay={240} className={styles.credHighlightCard}>
              <div className={styles.credHeaderGroup}>
                <span className={styles.credKicker}>المجتمع والقطاع المهني</span>
                <h3 className={styles.credTitle}>المشاركات والعضويات المهنية</h3>
                <p className={styles.credDesc}>
                  {credentialsContentAr.memberships.map((m) => m.organization).join(" · ")}
                </p>
              </div>
              <Link
                href="/ar/capabilities#heading-memberships"
                className={styles.credActionLink}
                aria-label="عرض العضويات والمشاركات في مصفوفة القدرات"
              >
                <span>عرض العضويات والمشاركات</span>
                <span aria-hidden="true">←</span>
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 5. Proof & Verification Section */}
      <ProofSection content={proofContentAr} locale="ar" />

      {/* 6. Concise Closing Editorial Contact Band */}
      <section className={styles.closingCtaSection} aria-labelledby="heading-closing-contact">
        <Container>
          <div className={styles.closingCtaRow}>
            <div className={styles.closingCtaCopy}>
              <h2 id="heading-closing-contact" className={styles.closingCtaTitle}>
                التواصل الهندسي المباشر ونسخ السيرة الذاتية
              </h2>
              <p className={styles.closingCtaText}>
                للاستفسارات المهنية وفرص هندسة البرمجيات والتعاون المعماري، أو لتحميل حزم السيرة الذاتية الرسمية متعددة اللغات.
              </p>
            </div>
            <div className={styles.closingCtaActions}>
              <Link href="/ar/contact" className={styles.flagshipCta}>
                <span>التواصل المباشر</span>
                <span aria-hidden="true">←</span>
              </Link>
              <Link href="/ar/contact#cv-downloads" className={styles.closingSecondaryLink}>
                <span>تحميل السيرة الذاتية الرسمية</span>
                <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

    </div>
  );
}
