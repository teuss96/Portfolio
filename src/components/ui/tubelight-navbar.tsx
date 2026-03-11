"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface NavBarProps {
  items: NavItem[];
  className?: string;
}

export function NavBar({ items, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0]?.name ?? "");
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const syncWithHash = () => {
      const currentHash = window.location.hash || "#inicio";
      const matchingItem = items.find((item) => item.url === currentHash);

      if (matchingItem) {
        setActiveTab(matchingItem.name);
      }
    };

    syncWithHash();

    window.addEventListener("hashchange", syncWithHash);

    return () => {
      window.removeEventListener("hashchange", syncWithHash);
    };
  }, [items]);

  useEffect(() => {
    const sectionElements = items
      .map((item) => {
        const id = item.url.replace("#", "");
        const element = document.getElementById(id);

        if (!element) return null;

        return { item, element };
      })
      .filter((entry): entry is { item: NavItem; element: HTMLElement } => entry !== null);

    if (sectionElements.length === 0) return;

    const visibleSections = new Map<
      string,
      { ratio: number; topDistance: number; name: string }
    >();

    const updateActiveSection = () => {
      const bestMatch = Array.from(visibleSections.entries())
        .sort(([, a], [, b]) => {
          if (b.ratio !== a.ratio) {
            return b.ratio - a.ratio;
          }

          return a.topDistance - b.topDistance;
        })[0];

      if (!bestMatch) return;

      const [hash, entry] = bestMatch;
      setActiveTab(entry.name);

      if (window.location.hash !== hash) {
        window.history.replaceState(null, "", hash);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const targetId = `#${entry.target.id}`;
          const matchingItem = items.find((item) => item.url === targetId);

          if (!matchingItem) return;

          if (entry.isIntersecting) {
            visibleSections.set(targetId, {
              ratio: entry.intersectionRatio,
              topDistance: Math.abs(entry.boundingClientRect.top),
              name: matchingItem.name,
            });
          } else {
            visibleSections.delete(targetId);
          }
        });

        updateActiveSection();
      },
      {
        root: null,
        rootMargin: "-35% 0px -35% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sectionElements.forEach(({ element }) => observer.observe(element));

    return () => {
      observer.disconnect();
      visibleSections.clear();
    };
  }, [items]);

  const handleNavigationClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem,
  ) => {
    if (!item.url.startsWith("#")) return;

    const targetElement = document.getElementById(item.url.replace("#", ""));

    if (!targetElement) return;

    event.preventDefault();
    setActiveTab(item.name);

    const behavior = prefersReducedMotion ? "auto" : "smooth";
    targetElement.scrollIntoView({ behavior, block: "start" });

    if (window.location.hash !== item.url) {
      window.history.pushState(null, "", item.url);
    }
  };

  return (
    <div
      className={cn(
        "pointer-events-none fixed bottom-0 left-1/2 z-[120] mb-6 -translate-x-1/2 sm:top-0 sm:mb-0 sm:pt-6",
        className,
      )}
    >
      <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-border bg-background/5 px-1 py-1 shadow-lg backdrop-blur-lg">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;

          return (
            <Link
              key={item.name}
              href={item.url}
              onClick={(event) => handleNavigationClick(event, item)}
              className={cn(
                "pointer-events-auto relative cursor-pointer rounded-full px-6 py-2 text-sm font-semibold transition-colors",
                "text-foreground/80 hover:text-primary",
                isActive && "bg-muted text-primary",
              )}
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={18} strokeWidth={2.5} />
              </span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 -z-10 w-full rounded-full bg-primary/5"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  <div className="absolute left-1/2 top-0 h-1 w-8 -translate-x-1/2 -translate-y-2 rounded-t-full bg-primary">
                    <div className="absolute -left-2 -top-2 h-6 w-12 rounded-full bg-primary/20 blur-md" />
                    <div className="absolute -top-1 h-6 w-8 rounded-full bg-primary/20 blur-md" />
                    <div className="absolute left-2 top-0 h-4 w-4 rounded-full bg-primary/20 blur-sm" />
                  </div>
                </motion.div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
