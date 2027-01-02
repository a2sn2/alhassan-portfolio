import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BrandLinks } from "@/components/brands/BrandLinks";
import { identityContent } from "@/content/identity";
import { identityContentAr } from "@/content/ar/identity";
import { identityContentDe } from "@/content/de/identity";
import { projectItems } from "@/content/projects";
import { projectItemsAr } from "@/content/ar/projects";
import { projectItemsDe } from "@/content/de/projects";
import { getProfileMedia, type SupportedLocale } from "@/content/profileMedia";
import { homeCopy } from "@/content/home";
import { getPublishedHomeUpdates } from "@/content/homeUpdates";
import { BetweenYearsStory } from "./BetweenYearsStory";
import styles from "./EditorialHome.module.css";

const identities = { en: identityContent, ar: identityContentAr, de: identityContentDe };
const collections = { en: projectItems, ar: projectItemsAr, de: projectItemsDe };

function Arrow({ locale, diagonal = false }: { locale: SupportedLocale; diagonal?: boolean }) {
  return <span aria-hidden="true" className={styles.arrow}>{diagonal ? (locale === "ar" ? "↖" : "↗") : (locale === "ar" ? "←" : "→")}</span>;
}

/** Original explanatory graphics, not product screenshots or fabricated inference results. */
function PlatformVisual({ locale }: { locale: SupportedLocale }) {
  const c = homeCopy[locale];
  return (
    <figure className={styles.platformVisual} aria-label={c.illustration}>
      <div className={styles.visualTop}><span>FOUNDATIONKIT</span><span>.NET 10</span></div>
      <div className={styles.platformLayers} aria-hidden="true">
        <div className={styles.layerBack}><span>01 / CORE</span><strong>17</strong><small>{c.diagramCore}</small></div>
        <div className={styles.layerMiddle}><span>02 / COMPOSER</span><strong>{"{ }"}</strong><small>{c.diagramComposer}</small></div>
        <div className={styles.layerFront}><span>03 / PROJECT STUDIO</span><div className={styles.miniGrid}><i /><i /><i /><i /></div><small>{c.diagramStudio}</small></div>
      </div>
      <figcaption>{c.illustration}</figcaption>
    </figure>
  );
}

function VisionVisual({ locale }: { locale: SupportedLocale }) {
  const c = homeCopy[locale];
  return (
    <figure className={styles.visionVisual} aria-label={c.illustration}>
      <div className={styles.visualTop}><span>VISION / EXPLORATION</span><span>PYTHON + OPENCV</span></div>
      <svg viewBox="0 0 520 300" fill="none" aria-hidden="true" className={styles.visionDrawing}>
        <path d="M40 240 260 120 480 240M40 200 260 80 480 200M40 160 260 40 480 160M95 270V70M150 270V40M205 270V10M315 270V10M370 270V40M425 270V70" stroke="currentColor" opacity=".12" />
        <circle cx="258" cy="145" r="79" stroke="currentColor" opacity=".18" />
        <circle cx="258" cy="145" r="112" stroke="currentColor" strokeDasharray="3 9" opacity=".3" />
        <path d="m218 124 40-24 42 24v49l-42 25-40-25z" fill="currentColor" fillOpacity=".12" stroke="currentColor" />
        <path d="m218 124 40 25 42-25M258 149v49" stroke="currentColor" />
        <path d="M189 108V82h30M298 82h30v26M328 184v27h-30M219 211h-30v-27" stroke="currentColor" strokeWidth="2.5" />
        <path d="M150 145h-49m-22 0h-9M367 145h49m22 0h9" stroke="currentColor" strokeDasharray="4 5" />
        <circle cx="258" cy="145" r="5" fill="currentColor" />
      </svg>
      <div className={styles.visionSteps}><span>{c.capture}</span><i aria-hidden="true" /><span>{c.interpret}</span><i aria-hidden="true" /><span>{c.detect}</span></div>
      <figcaption>{c.illustration}</figcaption>
    </figure>
  );
}

export function EditorialHome({ locale }: { locale: SupportedLocale }) {
  const c = homeCopy[locale];
  const identity = identities[locale];
  const projects = collections[locale];
  const prefix = locale === "en" ? "" : `/${locale}`;
  const portrait = getProfileMedia("studio", locale);
  const updates = getPublishedHomeUpdates();
  const platform = projects.find((p) => p.id === "foundationkit-dotnet")!;
  const vision = projects.find((p) => p.id === "real-time-object-detection")!;

  return (
    <div className={styles.home}>
      <section className={styles.hero} id="top" aria-label={locale === "ar" ? "مقدمة" : locale === "de" ? "Einleitung" : "Introduction"}>
        <Container>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}><span className={styles.smallRule} aria-hidden="true" />{c.welcome}</p>
              <h1 className={styles.name}>{identity.fullName}</h1>
              <p className={styles.heroHeadline}>{c.headline[0]}<br /><em>{c.headline[1]}</em></p>
              <p className={styles.intro}>{c.introduction}</p>
              <div className={styles.actions}>
                <Link href="#selected-work" className={styles.primaryAction}>{c.workAction}<Arrow locale={locale} /></Link>
                <Link href={`${prefix}/about`} className={styles.textAction}>{c.aboutAction}<Arrow locale={locale} diagonal /></Link>
              </div>
              <div className={styles.heroMeta}><span>{identity.role}</span><span aria-hidden="true">/</span><span>{identity.location}</span></div>
            </div>
            <div className={styles.portraitComposition} data-testid="hero-portrait-stage">
              <span className={styles.portraitOrbit} aria-hidden="true" />
              <div className={styles.portraitFrame}>
                <Image src={portrait.src} width={portrait.width} height={portrait.height} alt={portrait.alt} preload sizes="(max-width: 760px) 82vw, 440px" className={styles.portrait} />
              </div>
              <div className={styles.portraitLabel}><span aria-hidden="true">✳</span><span>SOFTWARE<br />& HUMAN IDEAS</span></div>
              <p className={styles.portraitCaption}>{c.portraitNote}</p>
              <span className={styles.portraitIndex} aria-hidden="true">01 / ALHASSAN</span>
            </div>
          </div>
          <div className={styles.heroBottom}><a href="#selected-work">{c.scroll}<span aria-hidden="true">↓</span></a><span>SOFTWARE · VISION · QUALITY</span></div>
        </Container>
      </section>

      {updates.length > 0 && (
        <section className={styles.section} id="latest-updates" aria-labelledby="home-updates-title">
          <Container>
            <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>{c.updatesKicker}</p><h2 id="home-updates-title">{c.updatesTitle}</h2></div></div>
            <div className={styles.updatesGrid}>
              {updates.map((item) => item.kind === "between-years" ? <BetweenYearsStory key={item.id} locale={locale} item={item} /> : (
                <article key={item.id} className={styles.update}>
                  {item.image && <Image src={item.image.src} width={item.image.width} height={item.image.height} alt={item.image.alt[locale]} sizes="(max-width: 760px) 90vw, 380px" className={styles.updateImage} />}
                  <div className={styles.updateMeta}><time dateTime={item.publishedAt}>{new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(item.publishedAt))}</time>{item.pinned && <span>{c.pinned}</span>}</div>
                  <h3>{item.title[locale]}</h3><p>{item.summary[locale]}</p>
                  {item.href && <Link href={item.href[locale]} className={styles.textAction}>{c.updateAction}<Arrow locale={locale} /></Link>}
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className={styles.section} id="selected-work" aria-labelledby="heading-featured-work">
        <Container>
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>{c.workKicker}</p><h2 id="heading-featured-work">{c.workTitle}</h2></div><Link href={`${prefix}/projects`} className={styles.textAction}>{c.allProjects}<span className={styles.count}>{projects.length}</span><Arrow locale={locale} /></Link></div>
          <div className={styles.workGrid}>
            <article className={styles.workCard}>
              <Link href={`${prefix}/projects/${platform.slug}`} className={styles.visualLink} aria-label={`${c.projectAction} — ${platform.title}`}><PlatformVisual locale={locale} /><span className={styles.visualArrow} aria-hidden="true">{locale === "ar" ? "↖" : "↗"}</span></Link>
              <div className={styles.workText}><div className={styles.workMeta}><span>01 / {c.platform}</span><span>{c.platformStatus}</span></div><h3><Link href={`${prefix}/projects/${platform.slug}`}>FoundationKit</Link></h3><p>{c.platformDescription}</p><Link href={`${prefix}/projects/${platform.slug}`} className={styles.textAction}>{c.projectAction}<Arrow locale={locale} /></Link></div>
            </article>
            <article className={styles.workCard}>
              <Link href={`${prefix}/projects/${vision.slug}`} className={styles.visualLink} aria-label={`${c.projectAction} — ${vision.title}`}><VisionVisual locale={locale} /><span className={styles.visualArrow} aria-hidden="true">{locale === "ar" ? "↖" : "↗"}</span></Link>
              <div className={styles.workText}><div className={styles.workMeta}><span>02 / {c.vision}</span><span>PYTHON / PYTORCH</span></div><h3><Link href={`${prefix}/projects/${vision.slug}`}>{c.visionTitle}</Link></h3><p>{c.visionDescription}</p><Link href={`${prefix}/projects/${vision.slug}`} className={styles.textAction}>{c.projectAction}<Arrow locale={locale} /></Link></div>
            </article>
          </div>
          <div className={styles.toolRail}><p>{c.tools}</p><BrandLinks ids={["dotnet", "python", "flutter", "pytorch", "opencv", "github"]} locale={locale} compact /></div>
        </Container>
      </section>

      <section className={`${styles.section} ${styles.exploreSection}`} aria-labelledby="home-explore-title">
        <Container>
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>{c.exploreKicker}</p><h2 id="home-explore-title">{c.exploreTitle}</h2></div><span className={styles.sectionIndex} aria-hidden="true">02 / EXPLORE</span></div>
          <div className={styles.portalGrid}>
            <Link href={`${prefix}/about`} className={`${styles.portal} ${styles.aboutPortal}`}><div className={styles.portalTop}><span>01</span><Arrow locale={locale} diagonal /></div><div className={styles.aboutVisual} aria-hidden="true"><Image src="/images/profile/illustrated-wave.png" width={1254} height={1254} alt="" sizes="(max-width: 760px) 110px, 148px" /><span>BEHIND<br />THE CODE.</span></div><h3>{c.aboutTitle}</h3><p>{c.aboutDescription}</p><span className={styles.portalCta}>{c.exploreAction}<Arrow locale={locale} /></span></Link>
            <Link href={`${prefix}/experience#ahd-financial-deputy`} className={`${styles.portal} ${styles.journeyPortal}`}><div className={styles.portalTop}><span>02</span><Arrow locale={locale} diagonal /></div><div className={styles.journeyVisual} aria-hidden="true">{c.journeySteps.map((s, i) => <div key={s}><span>{`0${i + 1}`}</span><i /><small>{s}</small></div>)}</div><h3>{c.journeyTitle}</h3><p>{c.journeyDescription}</p><span className={styles.portalCta}>{c.exploreAction}<Arrow locale={locale} /></span></Link>
            <Link href={`${prefix}/capabilities`} className={`${styles.portal} ${styles.knowledgePortal}`}><div className={styles.portalTop}><span>03</span><Arrow locale={locale} diagonal /></div><div className={styles.knowledgeVisual} aria-hidden="true"><span>{"{ }"}</span><span>+</span><span>✓</span></div><h3>{c.knowledgeTitle}</h3><p>{c.knowledgeDescription}</p><span className={styles.portalCta}>{c.exploreAction}<Arrow locale={locale} /></span></Link>
            <article className={`${styles.portal} ${styles.communityPortal}`}><div className={styles.portalTop}><span>04</span><Arrow locale={locale} diagonal /></div><div className={styles.communityVisual}><BrandLinks ids={["cyber", "nastatee", "spe"]} locale={locale} compact /></div><h3><Link href={`${prefix}/capabilities#heading-memberships`}>{c.communityTitle}</Link></h3><p>{c.communityDescription}</p><Link href={`${prefix}/capabilities#heading-memberships`} className={styles.portalCta}>{c.exploreAction}<Arrow locale={locale} /></Link></article>
          </div>
        </Container>
      </section>

      <section className={styles.closing} aria-labelledby="heading-closing-contact"><Container><div className={styles.closingInner}><span className={styles.closingMark} aria-hidden="true">✳</span><h2 id="heading-closing-contact">{c.closing}<br /><em>{c.closingAccent}</em></h2><p>{c.closingText}</p><div className={styles.actions}><Link href={`${prefix}/contact`} className={styles.primaryAction}>{c.contactAction}<Arrow locale={locale} /></Link><Link href={`${prefix}/contact#cv-downloads`} className={styles.textAction}>{c.cvAction}<Arrow locale={locale} diagonal /></Link></div></div></Container></section>
    </div>
  );
}
