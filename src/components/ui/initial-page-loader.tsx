'use client';

import { useEffect, useRef, useState } from "react";

import KineticDotsLoader from "@/components/ui/kinetic-dots-loader";

type Phase = "visible" | "fading" | "hidden";

export function InitialPageLoader() {
  const [phase, setPhase] = useState<Phase>("visible");
  const hideTimeoutRef = useRef<number | null>(null);
  const fadeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const startedAt = window.performance.now();
    const minimumVisibleMs = 1400;

    const beginFadeOut = () => {
      const elapsed = window.performance.now() - startedAt;
      const remaining = Math.max(0, minimumVisibleMs - elapsed);

      hideTimeoutRef.current = window.setTimeout(() => {
        setPhase("fading");

        fadeTimeoutRef.current = window.setTimeout(() => {
          setPhase("hidden");
        }, 450);
      }, remaining);
    };

    if (document.readyState === "complete") {
      beginFadeOut();
    } else {
      window.addEventListener("load", beginFadeOut, { once: true });
    }

    return () => {
      window.removeEventListener("load", beginFadeOut);

      if (hideTimeoutRef.current !== null) {
        window.clearTimeout(hideTimeoutRef.current);
      }

      if (fadeTimeoutRef.current !== null) {
        window.clearTimeout(fadeTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const shouldLockScroll = phase !== "hidden";
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    if (shouldLockScroll) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [phase]);

  if (phase === "hidden") {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-[#04070d] transition-opacity duration-500 ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,255,0.12),transparent_28%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_18%,transparent_82%,rgba(255,255,255,0.04))]" />
      <div className="relative flex flex-col items-center gap-4">
        <KineticDotsLoader />
        <span className="text-[10px] uppercase tracking-[0.34em] text-white/42">
          Carregando
        </span>
      </div>
    </div>
  );
}
