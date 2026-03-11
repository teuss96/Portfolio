"use client";

import { type RefObject, useEffect, useState } from "react";

export function useElementInView<T extends Element>(
  ref: RefObject<T | null>,
  options?: IntersectionObserverInit,
  initialValue = true,
) {
  const [isInView, setIsInView] = useState(initialValue);
  const root = options?.root ?? null;
  const rootMargin = options?.rootMargin ?? "0px";
  const threshold = options?.threshold ?? 0;
  const thresholdKey = Array.isArray(threshold)
    ? threshold.join(",")
    : `${threshold}`;

  useEffect(() => {
    const element = ref.current;

    if (!element || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, { root, rootMargin, threshold });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [ref, root, rootMargin, threshold, thresholdKey]);

  return isInView;
}
