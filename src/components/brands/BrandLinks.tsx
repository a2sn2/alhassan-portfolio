"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import { brandAssets, type BrandAsset, type BrandId, type BrandLocale } from "@/content/brands";
import { socialLinks } from "@/content/social";
import styles from "./BrandLinks.module.css";

export function BrandLink({ id, locale = "en", href, compact = false }: {
  id: BrandId;
  locale?: BrandLocale;
  href?: string;
  compact?: boolean;
}) {
  const clipId = `brand-${useId().replace(/:/g, "")}`;
  const asset: BrandAsset = brandAssets[id];
  const name = asset.name[locale];
  const label = locale === "ar"
    ? `زيارة ${name} — يفتح في تبويب جديد`
    : locale === "de"
    ? `${name} besuchen — öffnet in einem neuen Tab`
    : `Visit ${name} — opens in a new tab`;
  const crop = asset.crop;
  const bounds = crop?.viewBox.split(" ");
  const [tooltip, setTooltip] = useState<{left: number; top: number; width: number; above: boolean} | null>(null);
  const showTooltip = (anchor: HTMLAnchorElement) => {
    const box = anchor.getBoundingClientRect();
    const width = Math.min(230, window.innerWidth - 24);
    setTooltip({
      left: Math.max(12, Math.min(box.left + box.width / 2 - width / 2, window.innerWidth - width - 12)),
      top: box.top > 100 ? box.top - 8 : box.bottom + 8,
      width,
      above: box.top > 100,
    });
  };

  return (
    <a
      href={href ?? asset.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-brand={id}
      data-brand-name={name}
      data-tooltip-open={tooltip ? "" : undefined}
      onMouseEnter={(event) => showTooltip(event.currentTarget)}
      onMouseLeave={(event) => { if (document.activeElement !== event.currentTarget) setTooltip(null); }}
      onFocus={(event) => showTooltip(event.currentTarget)}
      onBlur={() => setTooltip(null)}
      onKeyDown={(event) => { if (event.key === "Escape") setTooltip(null); }}
      style={tooltip ? {
        "--brand-tip-left": `${tooltip.left}px`,
        "--brand-tip-top": `${tooltip.top}px`,
        "--brand-tip-width": `${tooltip.width}px`,
        "--brand-tip-transform": tooltip.above ? "translateY(-100%)" : "none",
      } as React.CSSProperties : undefined}
      className={`${styles.link} ${compact ? styles.compact : ""} ${asset.darkSurface ? styles.darkSurface : ""}`}
    >
      {crop && bounds ? (
        <svg viewBox={crop.viewBox} className={styles.visual} aria-hidden="true" focusable="false">
          <defs>
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
              <rect x={bounds[0]} y={bounds[1]} width={bounds[2]} height={bounds[3]} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <image href={asset.src} width={crop.width} height={crop.height} transform={crop.transform} />
          </g>
        </svg>
      ) : (
        <Image src={asset.src} width={64} height={64} alt="" unoptimized className={styles.visual} />
      )}
    </a>
  );
}

export function BrandLinks({ ids, locale = "en", compact = false, ownership = false }: {
  ids: BrandId[];
  locale?: BrandLocale;
  compact?: boolean;
  ownership?: boolean;
}) {
  if (ids.length === 0) return null;
  const relation = locale === "ar"
    ? "جيب مملوكة لشركة عهد للخدمات المالية"
    : locale === "de"
    ? "Jaib ist ein Produkt von AHD Financial Services"
    : "Jaib is owned by AHD Financial Services";
  return (
    <div className={styles.group} data-brand-group={ownership ? "ahd-jaib" : undefined} role={ownership ? "group" : undefined} aria-label={ownership ? relation : undefined}>
      <div className={styles.row}>
        {ids.map((id, index) => <React.Fragment key={id}>
          {ownership && index > 0 && <span className={styles.connector} aria-hidden="true" />}
          <BrandLink id={id} locale={locale} compact={compact} />
        </React.Fragment>)}
      </div>
    </div>
  );
}

export function SocialBrandLinks({ locale = "en" }: { locale?: BrandLocale }) {
  return (
    <div className={styles.row}>
      {socialLinks.map((social) => (
        <BrandLink key={social.platform} id={social.platform.toLowerCase() as BrandId}
          href={social.url} locale={locale} compact />
      ))}
    </div>
  );
}
