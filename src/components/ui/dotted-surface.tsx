'use client';

import { useTheme } from "next-themes";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

import { useDocumentVisibility } from "@/hooks/use-document-visibility";
import { useElementInView } from "@/hooks/use-element-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

type DottedSurfaceProps = Omit<React.ComponentProps<"div">, "ref">;

export function DottedSurface({
  className,
  children,
  ...props
}: DottedSurfaceProps) {
  const { resolvedTheme } = useTheme();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDocumentVisible = useDocumentVisibility();

  const rootRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useElementInView(rootRef, { threshold: 0.05 });
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    particles: THREE.Points[];
    animationId: number;
    count: number;
  } | null>(null);
  const animationControllerRef = useRef<{
    start: () => void;
    stop: () => void;
  } | null>(null);
  const shouldAnimateRef = useRef(true);

  const shouldAnimate = isDocumentVisible && isInView;

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const isConstrainedDevice =
      typeof navigator !== "undefined" && navigator.hardwareConcurrency <= 4;
    const lowPowerMode = prefersReducedMotion || isConstrainedDevice;
    const SEPARATION = lowPowerMode ? 165 : 150;
    const AMOUNTX = lowPowerMode ? 28 : 40;
    const AMOUNTY = lowPowerMode ? 42 : 60;
    const isDark = resolvedTheme !== "light";

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(isDark ? 0x05070d : 0xffffff, 2000, 10000);

    const bounds = container.getBoundingClientRect();
    const width = bounds.width || window.innerWidth;
    const height = bounds.height || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 10000);
    camera.position.set(0, 355, 1220);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !lowPowerMode,
    });
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, lowPowerMode ? 1 : 1.5),
    );
    renderer.setSize(width, height);
    renderer.setClearColor(scene.fog.color, 0);
    renderer.domElement.style.pointerEvents = "none";

    container.appendChild(renderer.domElement);

    const particles: THREE.Points[] = [];
    const positions: number[] = [];
    const colors: number[] = [];
    const geometry = new THREE.BufferGeometry();

    for (let ix = 0; ix < AMOUNTX; ix++) {
      for (let iy = 0; iy < AMOUNTY; iy++) {
        const x = ix * SEPARATION - (AMOUNTX * SEPARATION) / 2;
        const y = 0;
        const z = iy * SEPARATION - (AMOUNTY * SEPARATION) / 2;

        positions.push(x, y, z);

        if (isDark) {
          colors.push(200 / 255, 200 / 255, 200 / 255);
        } else {
          colors.push(0, 0, 0);
        }
      }
    }

    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 8,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);
    particles.push(points);

    let count = 0;
    let animationId = 0;
    let isAnimating = false;

    const animate = () => {
      if (!shouldAnimateRef.current) {
        isAnimating = false;
        return;
      }

      animationId = window.requestAnimationFrame(animate);

      if (sceneRef.current) {
        sceneRef.current.animationId = animationId;
      }

      const positionAttribute = geometry.attributes.position;
      const nextPositions = positionAttribute.array as Float32Array;

      let i = 0;
      for (let ix = 0; ix < AMOUNTX; ix++) {
        for (let iy = 0; iy < AMOUNTY; iy++) {
          const index = i * 3;

          nextPositions[index + 1] =
            Math.sin((ix + count) * 0.3) * 50 +
            Math.sin((iy + count) * 0.5) * 50;

          i++;
        }
      }

      positionAttribute.needsUpdate = true;
      renderer.render(scene, camera);
      count += lowPowerMode ? 0.06 : 0.1;
    };

    const startAnimation = () => {
      if (isAnimating) return;

      shouldAnimateRef.current = true;
      isAnimating = true;
      animationId = window.requestAnimationFrame(animate);
    };

    const stopAnimation = () => {
      shouldAnimateRef.current = false;

      if (!isAnimating) return;

      isAnimating = false;
      window.cancelAnimationFrame(animationId);
    };

    const handleResize = () => {
      const nextBounds = container.getBoundingClientRect();
      const nextWidth = nextBounds.width || window.innerWidth;
      const nextHeight = nextBounds.height || window.innerHeight;

      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, lowPowerMode ? 1 : 1.5),
      );
      renderer.setSize(nextWidth, nextHeight);
    };

    window.addEventListener("resize", handleResize);
    animationControllerRef.current = {
      start: startAnimation,
      stop: stopAnimation,
    };

    sceneRef.current = {
      scene,
      camera,
      renderer,
      particles,
      animationId,
      count,
    };

    return () => {
      window.removeEventListener("resize", handleResize);
      stopAnimation();
      animationControllerRef.current = null;

      if (sceneRef.current) {
        window.cancelAnimationFrame(sceneRef.current.animationId);

        sceneRef.current.scene.traverse((object) => {
          if (object instanceof THREE.Points) {
            object.geometry.dispose();

            if (Array.isArray(object.material)) {
              object.material.forEach((entry) => entry.dispose());
            } else {
              object.material.dispose();
            }
          }
        });

        sceneRef.current.renderer.dispose();

        if (container.contains(sceneRef.current.renderer.domElement)) {
          container.removeChild(sceneRef.current.renderer.domElement);
        }
      }
    };
  }, [prefersReducedMotion, resolvedTheme]);

  useEffect(() => {
    shouldAnimateRef.current = shouldAnimate;

    if (!animationControllerRef.current) return;

    if (shouldAnimate) {
      animationControllerRef.current.start();
      return;
    }

    animationControllerRef.current.stop();
  }, [shouldAnimate]);

  return (
    <div
      ref={rootRef}
      className={cn("absolute inset-0 z-0 overflow-hidden", className)}
      {...props}
    >
      <div
        ref={containerRef}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      />
      <div className="pointer-events-auto relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
}
