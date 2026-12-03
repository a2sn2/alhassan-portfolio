"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./Reveal.module.css";

export interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "none";
  className?: string;
  as?: "div" | "section" | "article" | "aside" | "header" | "footer";
}

type RevealPhase = "ready" | "pending" | "visible";

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<RevealPhase>("ready");

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isPrintMedia = window.matchMedia("print").matches;
    if (prefersReducedMotion || isPrintMedia || !("IntersectionObserver" in window)) {
      return;
    }

    const isNearOrAboveViewport = () => {
      const rect = node.getBoundingClientRect();
      return rect.top <= window.innerHeight + 60;
    };

    if (isNearOrAboveViewport()) {
      return;
    }

    let revealed = false;
    let observer: IntersectionObserver | null = null;

    const cleanup = () => {
      observer?.disconnect();
      observer = null;
      window.removeEventListener("scroll", checkViewport);
      window.removeEventListener("resize", checkViewport);
      window.removeEventListener("hashchange", revealNow);
      window.removeEventListener("popstate", revealNow);
      window.removeEventListener("beforeprint", revealNow);
      node.removeEventListener("focusin", revealNow);
      node.removeEventListener("beforematch", revealNow);
    };

    const revealNow = () => {
      if (revealed) return;
      revealed = true;
      cleanup();
      setPhase("visible");
    };

    const checkViewport = () => {
      if (isNearOrAboveViewport()) {
        revealNow();
      }
    };

    const rafId = window.requestAnimationFrame(() => {
      if (revealed) return;
      if (isNearOrAboveViewport()) {
        revealed = true;
        return;
      }

      setPhase("pending");

      observer = new IntersectionObserver(
        (entries) => {
          const [entry] = entries;
          if (entry && (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 60)) {
            revealNow();
          }
        },
        {
          rootMargin: "60px 0px 60px 0px",
          threshold: 0.01,
        }
      );
      observer.observe(node);

      window.addEventListener("scroll", checkViewport, { passive: true });
      window.addEventListener("resize", checkViewport, { passive: true });
      window.addEventListener("hashchange", revealNow);
      window.addEventListener("popstate", revealNow);
      window.addEventListener("beforeprint", revealNow);
      node.addEventListener("focusin", revealNow);
      node.addEventListener("beforematch", revealNow);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      cleanup();
    };
  }, []);

  const isVisible = phase !== "pending";

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${direction === "none" ? styles.noTransform : ""} ${
        phase === "pending" ? styles.pending : styles.visible
      } ${className}`.trim()}
      style={{
        transitionDelay: phase === "visible" && delay ? `${delay}ms` : undefined,
      }}
      data-revealed={isVisible ? "true" : "false"}
    >
      {children}
    </Tag>
  );
}
