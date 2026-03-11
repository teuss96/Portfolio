"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function ParallaxComponent() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!parallaxRef.current || prefersReducedMotion) {
      return;
    }

    const context = gsap.context(() => {
      const triggerElement = parallaxRef.current?.querySelector(
        "[data-parallax-layers]",
      );

      if (!triggerElement) {
        return;
      }

      const animatedLayers = triggerElement.querySelectorAll("[data-parallax-layer]");

      gsap.set(animatedLayers, {
        force3D: true,
        willChange: "transform",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: "0% 0%",
          end: "100% 0%",
          scrub: 0.35,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
        },
      });

      const layers = [
        { layer: "1", yPercent: 70 },
        { layer: "2", yPercent: 55 },
        { layer: "3", yPercent: 40 },
        { layer: "4", yPercent: 10 },
      ];

      layers.forEach((layerObj, idx) => {
        tl.to(
          triggerElement.querySelectorAll(
            `[data-parallax-layer="${layerObj.layer}"]`,
          ),
          {
            yPercent: layerObj.yPercent,
            ease: "none",
          },
          idx === 0 ? undefined : "<",
        );
      });

      const images = Array.from(
        parallaxRef.current?.querySelectorAll<HTMLImageElement>(
          ".parallax__layer-img",
        ) ?? [],
      );

      let remaining = images.length;

      const refreshAfterLoad = () => {
        remaining -= 1;
        if (remaining <= 0) {
          ScrollTrigger.refresh();
        }
      };

      if (remaining === 0) {
        ScrollTrigger.refresh();
        return;
      }

      images.forEach((image) => {
        if (image.complete) {
          refreshAfterLoad();
          return;
        }

        image.addEventListener("load", refreshAfterLoad, { once: true });
        image.addEventListener("error", refreshAfterLoad, { once: true });
      });
    }, parallaxRef);

    return () => {
      context.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <div className="parallax" ref={parallaxRef}>
      <section className="parallax__header">
        <div className="parallax__visuals">
          <div className="parallax__black-line-overflow"></div>
          <div data-parallax-layers className="parallax__layers">
            <img
              src="https://cdn.prod.website-files.com/671752cd4027f01b1b8f1c7f/6717795be09b462b2e8ebf71_osmo-parallax-layer-3.webp"
              loading="eager"
              width="800"
              data-parallax-layer="1"
              alt=""
              className="parallax__layer-img"
            />
            <img
              src="https://cdn.prod.website-files.com/671752cd4027f01b1b8f1c7f/6717795b4d5ac529e7d3a562_osmo-parallax-layer-2.webp"
              loading="eager"
              width="800"
              data-parallax-layer="2"
              alt=""
              className="parallax__layer-img"
            />
            <div data-parallax-layer="3" className="parallax__layer-title">
              <h2 className="parallax__title">Mateus Reinaux</h2>
            </div>
            <img
              src="https://cdn.prod.website-files.com/671752cd4027f01b1b8f1c7f/6717795bb5aceca85011ad83_osmo-parallax-layer-1.webp"
              loading="eager"
              width="800"
              data-parallax-layer="4"
              alt=""
              className="parallax__layer-img"
            />
          </div>
          <div className="parallax__fade"></div>
        </div>
      </section>
    </div>
  );
}
