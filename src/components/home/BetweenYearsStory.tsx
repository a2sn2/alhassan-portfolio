import Link from "next/link";
import type { CSSProperties } from "react";
import type { HomeUpdate } from "@/content/homeUpdates";
import type { SupportedLocale } from "@/content/profileMedia";
import styles from "./BetweenYearsStory.module.css";

const copy = {
  ar: {
    category: "افتتاحية · بين عامين", open: "بين عامين", close: "طيّ القصة", days: "365 يومًا من العمل والتجربة",
    note: "النقاط تمثل أيام 2026؛ مساحة للتجربة والتعلّم.",
    chapters: [
      ["أفكار", "تبدأ الرحلة بسؤال.", "فكرة تستحق الاستكشاف، وتجربة تفتح احتمالًا جديدًا."],
      ["حلول", "الفكرة تأخذ شكلًا.", "بالتعلّم والبناء والمراجعة، تتحول الأفكار إلى حلول."],
      ["أثر", "التفاصيل تصنع الفرق.", "في وضوح التجربة، وفي العناية بما نبنيه خطوة بخطوة."],
    ],
    next: "رؤية أوضح. اتجاه جديد.", ending: "نغلق فصلًا ونبدأ آخر. المستقبل نصنعه خطوة بخطوة.",
    action: "استكشف ما أبنيه", published: "نُشرت في",
  },
  en: {
    category: "Editorial · Between two years", open: "Between two years", close: "Close the story", days: "365 days of work and exploration",
    note: "The dots represent the days of 2026: room to explore and learn.",
    chapters: [
      ["Ideas", "It begins with a question.", "An idea worth exploring. An experiment that opens a new possibility."],
      ["Solutions", "An idea takes shape.", "Through learning, building and reviewing, ideas become solutions."],
      ["Impact", "The details make a difference.", "In the clarity of an experience and the care we put into what we build, step by step."],
    ],
    next: "A clearer vision. A new direction.", ending: "One chapter closes and another begins. We shape the future one step at a time.",
    action: "Explore what I’m building", published: "Published",
  },
  de: {
    category: "Editorial · Zwischen zwei Jahren", open: "Zwischen zwei Jahren", close: "Geschichte schließen", days: "365 Tage Arbeit und Erfahrung",
    note: "Die Punkte stehen für die Tage des Jahres 2026: Raum zum Erkunden und Lernen.",
    chapters: [
      ["Ideen", "Am Anfang steht eine Frage.", "Eine Idee, die es zu erkunden lohnt. Ein Versuch, der neue Möglichkeiten eröffnet."],
      ["Lösungen", "Eine Idee nimmt Gestalt an.", "Durch Lernen, Entwickeln und Überprüfen werden aus Ideen Lösungen."],
      ["Wirkung", "Details machen den Unterschied.", "In einer klaren Erfahrung und in der Sorgfalt, mit der wir Schritt für Schritt etwas entwickeln."],
    ],
    next: "Klarere Sicht. Neue Richtung.", ending: "Ein Kapitel endet, ein neues beginnt. Die Zukunft gestalten wir Schritt für Schritt.",
    action: "Meine Arbeiten entdecken", published: "Veröffentlicht am",
  },
};

/** Calendar dots morph into paths: an editorial metaphor, not an activity metric. */
function YearDrawing() {
  return (
    <svg viewBox="0 0 560 330" className={styles.drawing} aria-hidden="true" focusable="false">
      <g className={styles.branches}>
        {Array.from({ length: 9 }, (_, branch) => (
          <path key={branch} d={`M280 294 Q280 190 ${72 + branch * 52} 35`} />
        ))}
      </g>
      {Array.from({ length: 365 }, (_, day) => {
        const x = 64 + (day % 25) * 18;
        const y = 39 + Math.floor(day / 25) * 18;
        const branch = day % 9;
        const progress = Math.floor(day / 9) / 41;
        const targetX = 280 + (72 + branch * 52 - 280) * progress * progress;
        const targetY = 294 - 259 * progress;
        return <circle key={day} cx={x} cy={y} r="2.7" className={day % 17 === 0 ? styles.accentDot : undefined} style={{ "--dx": `${targetX - x}px`, "--dy": `${targetY - y}px` } as CSSProperties} />;
      })}
    </svg>
  );
}

export function BetweenYearsStory({ locale, item }: { locale: SupportedLocale; item: HomeUpdate }) {
  const c = copy[locale];
  const prefix = locale === "en" ? "" : `/${locale}`;
  return (
    <article className={styles.story} aria-labelledby="between-years-title" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <details className={styles.disclosure} id="between-years">
        <summary className={styles.cover}>
          <span className={styles.art} aria-hidden="true">
            <span className={styles.year}><span className={styles.oldYear}>2026</span><span className={styles.newYear}>2027</span></span>
            <YearDrawing />
          </span>
          <span className={styles.coverCopy}>
            <span className={styles.eyebrow}>{c.category}</span>
            <span className={styles.title} id="between-years-title">{item.title[locale]}</span>
            <span className={styles.description}>{item.summary[locale]}</span>
            <span className={styles.trigger}><span className={styles.openLabel}>{c.open}</span><span className={styles.closeLabel}>{c.close}</span><span className={styles.plus} aria-hidden="true">+</span></span>
          </span>
        </summary>
        <div className={styles.body}>
          <div className={styles.chapterIntro}><h3>{c.days}</h3><p>{c.note}</p></div>
          <div className={styles.chapters}>
            {c.chapters.map(([label, title, text], index) => (
              <section key={label} className={styles.chapter} aria-labelledby={`year-chapter-${index}`}>
                <span className={styles.chapterNumber} aria-hidden="true">0{index + 1}</span>
                <div className={`${styles.glyph} ${styles[`glyph${index}`]}`} aria-hidden="true"><i /><i /><i /></div>
                <p className={styles.chapterLabel}>{label}</p><h4 id={`year-chapter-${index}`}>{title}</h4><p>{text}</p>
              </section>
            ))}
          </div>
          <div className={styles.horizon}>
            <svg viewBox="0 0 800 190" aria-hidden="true" className={styles.horizonLines}><path d="M-20 170 Q220 170 400 100 T820 10M-20 190 Q260 190 420 125 T820 40M-20 140 Q200 140 380 70 T820 -20" /></svg>
            <span className={styles.nextYear}>2027</span><h3>{c.next}</h3><p>{c.ending}</p>
            <Link href={`${prefix}/projects`} className={styles.action}>{c.action}<span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span></Link>
          </div>
          <p className={styles.date}>{c.published} <time dateTime={item.publishedAt}>{new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(item.publishedAt))}</time></p>
        </div>
      </details>
    </article>
  );
}
