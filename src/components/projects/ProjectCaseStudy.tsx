import React from "react";
import styles from "./ProjectCaseStudy.module.css";
import { ProjectItem } from "@/contracts/projects";
import { formatProjectCategory } from "@/utils/categories";
import { projectEvidenceMap } from "@/content/evidence";
import { FlagshipBlueprint } from "./FlagshipBlueprint";
import { BackToProjectsLink } from "./BackToProjectsLink";
import { BidiText } from "@/components/ui/BidiText";
import { BrandLinks } from "@/components/brands/BrandLinks";
import { technologyBrandIds } from "@/utils/brands";

interface ProjectCaseStudyProps {
  project: ProjectItem;
  locale?: "en" | "ar" | "de";
}

interface Chapter {
  id: string;
  label: string;
}

export function ProjectCaseStudy({ project, locale = "en" }: ProjectCaseStudyProps) {
  const isDe = locale === "de";
  const isAr = locale === "ar";

  // Dynamically assemble chapters based purely on verified available content
  const chapters: Chapter[] = [];
  if (project.problem) {
    chapters.push({
      id: "problem",
      label: isDe
        ? "Problem & Kontext"
        : isAr
        ? "المشكلة وسياق الهندسة"
        : "Problem & Context",
    });
  }
  if (project.role) {
    chapters.push({
      id: "role",
      label: isDe
        ? "Rolle & Verantwortung"
        : isAr
        ? "الدور والمسؤولية الهندسية"
        : "Role & Responsibility",
    });
  }
  if (project.architecture) {
    chapters.push({
      id: "architecture",
      label: isDe
        ? "Systemarchitektur & Datenfluss"
        : isAr
        ? "بنية النظام وتدفق البيانات"
        : "System Architecture",
    });
  }
  if (project.solution) {
    chapters.push({
      id: "solution",
      label: isDe
        ? "Entwickelte Lösung"
        : isAr
        ? "الحل الهندسي المنفّذ"
        : "Engineered Solution",
    });
  }
  if (project.implementationHighlights && project.implementationHighlights.length > 0) {
    chapters.push({
      id: "implementation",
      label: isDe
        ? "Implementierungs-Highlights"
        : isAr
        ? "أبرز نقاط التنفيذ"
        : "Implementation",
    });
  }
  if (project.technologies && project.technologies.length > 0) {
    chapters.push({
      id: "technologies",
      label: isDe
        ? "Eingesetzte Technologien"
        : isAr
        ? "التقنيات المعتمدة"
        : "Verified Technologies",
    });
  }
  if (project.result) {
    chapters.push({
      id: "outcomes",
      label: isDe
        ? "Ergebnisse & Umfang"
        : isAr
        ? "النتائج المعتمدة ونطاق التسليم"
        : "Verified Outcomes",
    });
  }

  const isRichCaseStudy = chapters.length >= 3;
  const backHref = isDe ? "/de/projects" : isAr ? "/ar/projects" : "/projects";

  const meta = projectEvidenceMap[project.slug];
  const secondaryRepo = project.evidence?.find(
    (e) => e.kind === "repository" && e.label === "Supporting Academic Archive"
  );

  const getStatusLabel = (status?: string) => {
    switch (status) {
      case "verified":
        return isDe
          ? "Verifiziert (Quellcode-belegt)"
          : isAr
          ? "موثّق (مدعوم بالمصدر)"
          : "Verified (Source-backed)";
      case "partial":
        return isDe
          ? "Ausgewähltes Quellarchiv"
          : isAr
          ? "أرشيف مصدري جزئي"
          : "Selected Source Archive";
      default:
        return null;
    }
  };

  const getPrimaryActionLabel = () => {
    if (meta?.status === "partial") {
      return isDe
        ? "Ausgewähltes Quellarchiv"
        : isAr
        ? "أرشيف مصدري جزئي"
        : "Selected Source Archive";
    }
    return isDe
      ? "Auf GitHub ansehen"
      : isAr
      ? "عرض في GitHub"
      : "View on GitHub";
  };

  const renderProjectRecord = () => {
    // Only render for verified or partial evidence.
    // Internal conflict and missing governance states must NOT be exposed to public visitors.
    if (!meta || meta.status === "conflict" || meta.status === "missing") {
      return null;
    }

    const isPartial = meta.status === "partial";
    const statusLabel = getStatusLabel(meta.status);
    const sourceKeyLabel = isPartial
      ? isDe
        ? "Quellarchiv"
        : isAr
        ? "أرشيف المصدر"
        : "Source Archive"
      : isDe
      ? "Quellcode"
      : isAr
      ? "الكود المصدري"
      : "Source Code";

    const sourceDisplayLabel = isPartial
      ? isDe
        ? "Ausgewähltes Quellarchiv"
        : isAr
        ? "أرشيف مصدري جزئي"
        : "Selected Source Archive"
      : project.repository?.repositoryName;

    return (
      <section
        className={styles.projectRecord}
        aria-label={
          isDe
            ? "Projektdatensatz"
            : isAr
            ? "سجل المشروع الهندسي"
            : "Engineering Project Record"
        }
      >
        <div className={styles.recordHeader}>
          <span className={styles.recordKicker}>
            {isDe
              ? "[ PROJEKTDATENSATZ ]"
              : isAr
              ? "[ سجل المشروع الهندسي ]"
              : "[ PROJECT RECORD ]"}
          </span>
          <span className={styles.recordSlug}>
            <bdi>id: {project.slug}</bdi>
          </span>
        </div>
        <div className={styles.recordTable}>
          {project.repository && (
            <div className={styles.recordRow}>
              <span className={styles.recordKey}>{sourceKeyLabel}</span>
              <div className={styles.recordValue}>
                <a
                  href={project.repository.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.recordLink}
                  aria-label={`${project.title} — ${sourceDisplayLabel}`}
                >
                  <span>{sourceDisplayLabel}</span>
                  <span className={styles.recordArrow} aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          )}

          <div className={styles.recordRow}>
            <span className={styles.recordKey}>
              {isDe ? "Nachweisstatus" : isAr ? "حالة التوثيق" : "Evidence Status"}
            </span>
            <div className={styles.recordValue}>
              <span className={styles.recordStatusText}>{statusLabel}</span>
            </div>
          </div>

          {meta?.evidenceUrl && (
            <div className={styles.recordRow}>
              <span className={styles.recordKey}>
                {isDe ? "Nachweisdatensatz" : isAr ? "ملف التوثيق" : "Documentation"}
              </span>
              <div className={styles.recordValue}>
                <a
                  href={meta.evidenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.recordLink}
                >
                  <span>docs/evidence/projects/{project.slug}</span>
                  <span className={styles.recordArrow} aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          )}

          {secondaryRepo && (
            <div className={styles.recordRow}>
              <span className={styles.recordKey}>
                {isDe ? "Akademisches Archiv" : isAr ? "الأرشيف الأكاديمي" : "Academic Archive"}
              </span>
              <div className={styles.recordValue}>
                <a
                  href={secondaryRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.recordLink}
                >
                  <span>a2sn2 / GraduationProject</span>
                  <span className={styles.recordArrow} aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  };

  return (
    <article className={styles.caseStudy}>
      <div className={styles.backLinkRow}>
        <BackToProjectsLink
          baseHref={backHref}
          locale={locale}
          className={styles.backLink}
          filterClassName={styles.filterReturnLink}
          variant="top"
        />
      </div>

      <header className={styles.header}>
        <div className={styles.metaRow}>
          <span className={styles.categoryBadge}>{formatProjectCategory(project.category, locale)}</span>
          {project.period && (
            <span className={styles.periodBadge}>
              <bdi>{project.period}</bdi>
            </span>
          )}
          {project.badge && <span className={styles.periodBadge}>· {project.badge}</span>}
        </div>

        <h1 className={styles.title}>
          <BidiText text={project.title} locale={locale} />
        </h1>
        <p className={styles.tagline}>
          <BidiText text={project.tagline} locale={locale} />
        </p>
      </header>

      {isRichCaseStudy ? (
        <div className={styles.contentLayout}>
          {/* Sticky Anchor Rail on Desktop */}
          <aside
            className={styles.stickyRail}
            aria-label={
              isDe
                ? "Abschnitte der Fallstudie"
                : isAr
                ? "أقسام دراسة الحالة"
                : "Case Study Sections"
            }
          >
            <span className={styles.railHeading}>
              {isDe ? "Kapitel" : isAr ? "الفصول" : "Chapters"}
            </span>
            {chapters.map((ch, idx) => (
              <a key={ch.id} href={`#${ch.id}`} className={styles.railLink}>
                {String(idx + 1).padStart(2, "0")}. {ch.label}
              </a>
            ))}
          </aside>

          {/* Storytelling Body */}
          <div className={styles.bodyContent}>
            {project.problem && (
              <section id="problem" className={styles.storySection}>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.sectionNumber}>01.</span>
                  <span>
                    {isDe
                      ? "Problem & Kontext"
                      : isAr
                      ? "المشكلة وسياق الهندسة"
                      : "The Problem & Engineering Context"}
                  </span>
                </h2>
                <p className={styles.sectionText}>
                  <BidiText text={project.problem} locale={locale} />
                </p>
              </section>
            )}

            {project.role && (
              <section id="role" className={styles.storySection}>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.sectionNumber}>
                    {String(chapters.findIndex((c) => c.id === "role") + 1).padStart(2, "0")}.
                  </span>
                  <span>
                    {isDe
                      ? "Rolle & Verantwortung"
                      : isAr
                      ? "الدور والمسؤولية الهندسية"
                      : "Engineering Role & Responsibility"}
                  </span>
                </h2>
                <p className={styles.sectionText}>
                  {isDe ? (
                    <>
                      Tätig als <strong>{project.role}</strong> mit Fokus auf Entwicklung, Tests und technische Implementierung.
                    </>
                  ) : isAr ? (
                    <>
                      عمل كـ <strong>{project.role}</strong>، مع التركيز على التطوير والاختبار والتنفيذ المعتمد.
                    </>
                  ) : (
                    <>
                      Served as <strong>{project.role}</strong>, focusing on development, testing, and verified implementation.
                    </>
                  )}
                </p>
              </section>
            )}

            {project.architecture && (
              <section id="architecture" className={styles.storySection}>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.sectionNumber}>
                    {String(chapters.findIndex((c) => c.id === "architecture") + 1).padStart(2, "0")}.
                  </span>
                  <span>
                    {isDe
                      ? "Systemarchitektur & Datenfluss"
                      : isAr
                      ? "بنية النظام وتدفق البيانات"
                      : "System Architecture & Data Flow"}
                  </span>
                </h2>
                <div className={styles.architectureBlock} dir="ltr">
                  {project.architecture}
                </div>
                {project.slug === "foundationkit-dotnet" && (
                  <div style={{ marginTop: "var(--space-4)" }}>
                    <FlagshipBlueprint locale={locale} />
                  </div>
                )}
              </section>
            )}

            {project.solution && (
              <section id="solution" className={styles.storySection}>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.sectionNumber}>
                    {String(chapters.findIndex((c) => c.id === "solution") + 1).padStart(2, "0")}.
                  </span>
                  <span>
                    {isDe
                      ? "Entwickelte Lösung"
                      : isAr
                      ? "الحل الهندسي المنفّذ"
                      : "Engineered Solution"}
                  </span>
                </h2>
                <p className={styles.sectionText}>
                  <BidiText text={project.solution} locale={locale} />
                </p>
              </section>
            )}

            {project.implementationHighlights && project.implementationHighlights.length > 0 && (
              <section id="implementation" className={styles.storySection}>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.sectionNumber}>
                    {String(chapters.findIndex((c) => c.id === "implementation") + 1).padStart(2, "0")}.
                  </span>
                  <span>
                    {isDe
                      ? "Implementierungs-Highlights"
                      : isAr
                      ? "أبرز نقاط التنفيذ"
                      : "Implementation Highlights"}
                  </span>
                </h2>
                <ul className={styles.highlightsList}>
                  {project.implementationHighlights.map((highlight, idx) => (
                    <li key={idx} className={styles.highlightItem}>
                      <BidiText text={highlight} locale={locale} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.technologies && project.technologies.length > 0 && (
              <section id="technologies" className={styles.storySection}>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.sectionNumber}>
                    {String(chapters.findIndex((c) => c.id === "technologies") + 1).padStart(2, "0")}.
                  </span>
                  <span>
                    {isDe
                      ? "Eingesetzte Technologien"
                      : isAr
                      ? "التقنيات المعتمدة"
                      : "Verified Technologies"}
                  </span>
                </h2>
                <div className={styles.techList}>
                  {project.technologies.map((tech) => (
                    <bdi key={tech} className={styles.techBadge}>
                      {tech}
                    </bdi>
                  ))}
                </div>
                <BrandLinks ids={technologyBrandIds(project.technologies)} locale={locale} compact />
              </section>
            )}

            {project.result && (
              <section id="outcomes" className={styles.storySection}>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.sectionNumber}>
                    {String(chapters.findIndex((c) => c.id === "outcomes") + 1).padStart(2, "0")}.
                  </span>
                  <span>
                    {isDe
                      ? "Ergebnisse & Umfang"
                      : isAr
                      ? "النتائج المعتمدة ونطاق التسليم"
                      : "Verified Results & Scope"}
                  </span>
                </h2>
                <div className={styles.resultCallout}>
                  <span className={styles.resultTitle}>
                    {isDe
                      ? "Ergebnis"
                      : isAr
                      ? "المُخرَج المعتمد"
                      : "Verified Deliverable"}
                  </span>
                  <p className={styles.resultText}>
                    <BidiText text={project.result} locale={locale} />
                  </p>
                </div>
              </section>
            )}

            {renderProjectRecord()}

            <div className={styles.actionsRow}>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimary}
                >
                  <span>{getPrimaryActionLabel()}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              <BackToProjectsLink
                baseHref={backHref}
                locale={locale}
                className={styles.backLink}
                variant="bottom"
              />
            </div>
          </div>
        </div>
      ) : (
        /* Concise Project Profile for Basic Evidence Tier (Structured engineering metadata without duplicating tagline) */
        <div className={styles.contentLayoutSingle}>
          {renderProjectRecord()}

          <section className={styles.storySection}>
            <h2 className={styles.sectionTitle}>
              <span>
                {isDe
                  ? "Projektumfang & Zusammenfassung"
                  : isAr
                  ? "نطاق المشروع وملخصه"
                  : "Project Scope & Summary"}
              </span>
            </h2>
            <dl className={styles.scopeFactsGrid}>
              <div className={styles.scopeFactItem}>
                <dt className={styles.scopeFactLabel}>
                  {isDe ? "Fachbereich" : isAr ? "المجال الهندسي" : "Engineering Domain"}
                </dt>
                <dd className={styles.scopeFactValue}>
                  {formatProjectCategory(project.category, locale)}
                </dd>
              </div>
              {project.badge && (
                <div className={styles.scopeFactItem}>
                  <dt className={styles.scopeFactLabel}>
                    {isDe ? "Systemklassifizierung" : isAr ? "التصنيف التقني" : "System Focus"}
                  </dt>
                  <dd className={styles.scopeFactValue}>{project.badge}</dd>
                </div>
              )}
              <div className={styles.scopeFactItem}>
                <dt className={styles.scopeFactLabel}>
                  {isDe ? "Dokumentationstiefe" : isAr ? "مستوى التوثيق" : "Profile Depth"}
                </dt>
                <dd className={styles.scopeFactValue}>
                  {isDe
                    ? "Kompaktes verifiziertes Projektprofil"
                    : isAr
                    ? "ملف مشروع هندسي موجز وموثّق"
                    : "Concise Verified Technical Profile"}
                </dd>
              </div>
            </dl>
          </section>

          {project.result && (
            <section className={styles.storySection}>
              <h2 className={styles.sectionTitle}>
                <span>
                  {isDe
                    ? "Ergebnisse & Umfang"
                    : isAr
                    ? "النتائج المعتمدة"
                    : "Verified Deliverable"}
                </span>
              </h2>
              <div className={styles.resultCallout}>
                <p className={styles.resultText}>
                  <BidiText text={project.result} locale={locale} />
                </p>
              </div>
            </section>
          )}

          {project.technologies && project.technologies.length > 0 && (
            <section className={styles.storySection}>
              <h2 className={styles.sectionTitle}>
                <span>
                  {isDe
                    ? "Eingesetzte Technologien"
                    : isAr
                    ? "التقنيات المعتمدة"
                    : "Verified Technologies"}
                </span>
              </h2>
              <div className={styles.techList}>
                {project.technologies.map((tech) => (
                  <bdi key={tech} className={styles.techBadge}>
                    {tech}
                  </bdi>
                ))}
              </div>
              <BrandLinks ids={technologyBrandIds(project.technologies)} locale={locale} compact />
            </section>
          )}

          <div className={styles.actionsRow}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnPrimary}
              >
                <span>{getPrimaryActionLabel()}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <BackToProjectsLink
              baseHref={backHref}
              locale={locale}
              className={styles.backLink}
              filterClassName={styles.filterReturnLink}
              variant="bottom"
            />
          </div>
        </div>
      )}
    </article>
  );
}
