'use client';

import { Syncopate } from "next/font/google";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const syncopate = Syncopate({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const Component = () => {
  const [count, setCount] = useState(0);

  return (
    <div className={cn("flex flex-col items-center gap-4 rounded-lg p-4")}>
      <h1 className="mb-2 text-2xl font-bold">Component Example</h1>
      <h2 className="text-xl font-semibold">{count}</h2>
      <div className="flex gap-2">
        <button onClick={() => setCount((prev) => prev - 1)}>-</button>
        <button onClick={() => setCount((prev) => prev + 1)}>+</button>
      </div>
    </div>
  );
};

export default function HalideLanding() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animationFrame = 0;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let isInteractive = false;

    const render = () => {
      currentX += (targetX - currentX) * 0.09;
      currentY += (targetY - currentY) * 0.09;

      canvas.style.transform = `rotateX(${55 + currentY / 2}deg) rotateZ(${
        -25 + currentX / 2
      }deg) scale(1)`;

      layersRef.current.forEach((layer, index) => {
        if (!layer) return;
        const depth = (index + 1) * 15;
        const moveX = currentX * (index + 1) * 0.2;
        const moveY = currentY * (index + 1) * 0.2;
        layer.style.transform = `translateZ(${depth}px) translate(${moveX}px, ${moveY}px)`;
      });

      animationFrame = window.requestAnimationFrame(render);
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!isInteractive) return;

      targetX = (window.innerWidth / 2 - event.pageX) / 25;
      targetY = (window.innerHeight / 2 - event.pageY) / 25;
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    canvas.style.opacity = "0";
    canvas.style.transform = "rotateX(90deg) rotateZ(0deg) scale(0.8)";

    const timeout = window.setTimeout(() => {
      canvas.style.transition = "all 2.5s cubic-bezier(0.16, 1, 0.3, 1)";
      canvas.style.opacity = "1";
      canvas.style.transform = "rotateX(55deg) rotateZ(-25deg) scale(1)";
    }, 300);

    const interactionTimeout = window.setTimeout(() => {
      canvas.style.transition = "none";
      isInteractive = true;
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseleave", handleMouseLeave);
      animationFrame = window.requestAnimationFrame(render);
    }, 2900);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.clearTimeout(timeout);
      window.clearTimeout(interactionTimeout);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <style>{`
        :root {
          --halide-bg: #090909;
          --halide-silver: #e6e4e1;
          --halide-accent: #ff4a11;
          --halide-grain-opacity: 0.12;
        }

        .halide-body {
          position: relative;
          min-height: 100svh;
          width: 100%;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background:
            radial-gradient(circle at 50% 60%, rgba(255, 255, 255, 0.025), transparent 34%),
            linear-gradient(90deg, rgba(255, 255, 255, 0.025), transparent 14%, transparent 86%, rgba(255, 255, 255, 0.025)),
            var(--halide-bg);
          color: var(--halide-silver);
        }

        .halide-grain {
          position: absolute;
          inset: 0;
          z-index: 4;
          pointer-events: none;
          opacity: var(--halide-grain-opacity);
        }

        .halide-viewport {
          position: relative;
          width: 100%;
          min-height: 100svh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          perspective: 2000px;
        }

        .halide-canvas-stage {
          width: 880px;
          height: 550px;
          transform: translate3d(-46px, 22px, 0);
          transform-origin: center center;
        }

        .halide-canvas-3d {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transform-origin: 50% 50%;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }

        .halide-layer {
          position: absolute;
          inset: 0;
          border: 1px solid rgba(226, 224, 220, 0.08);
          background-position: center;
          background-repeat: no-repeat;
          background-size: cover;
          transition: transform 0.5s ease;
        }

        .halide-layer-1 {
          background-image: url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200');
          filter: grayscale(1) contrast(1.2) brightness(0.5);
        }

        .halide-layer-2 {
          background-image: url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200');
          filter: grayscale(1) contrast(1.1) brightness(0.7);
          opacity: 0.6;
          mix-blend-mode: screen;
        }

        .halide-layer-3 {
          background-image: url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=1200');
          filter: grayscale(1) contrast(1.3) brightness(0.8);
          opacity: 0.4;
          mix-blend-mode: overlay;
        }

        .halide-contours {
          position: absolute;
          width: 200%;
          height: 200%;
          top: -50%;
          left: -50%;
          background-image: repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 40px, rgba(255,255,255,0.05) 41px, transparent 42px);
          transform: translateZ(120px);
          pointer-events: none;
        }

        .halide-interface-grid {
          position: absolute;
          inset: 0;
          z-index: 3;
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: auto 1fr auto;
          padding: 5rem 4.8rem 4.2rem;
          pointer-events: none;
        }

        .halide-brand {
          align-self: start;
          font-size: 0.92rem;
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .halide-meta {
          align-self: start;
          justify-self: end;
          text-align: right;
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 0.78rem;
          line-height: 1.55;
          color: var(--halide-accent);
        }

        .halide-hero-title {
          grid-column: 1 / -1;
          align-self: center;
          max-width: 6.8ch;
          margin-top: 4.75rem;
          font-family: var(--font-instrument), sans-serif;
          font-size: clamp(4.1rem, 7.3vw, 7.7rem);
          font-weight: 300;
          line-height: 0.88;
          letter-spacing: -0.08em;
          color: rgba(242, 240, 236, 0.94);
        }

        .halide-footer-row {
          grid-column: 1 / -1;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
        }

        .halide-archive {
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 0.78rem;
          line-height: 1.65;
          color: rgba(236, 233, 228, 0.92);
        }

        .halide-cta-button {
          pointer-events: auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 15.6rem;
          min-height: 4.25rem;
          padding: 1rem 2.15rem;
          background: #efefed;
          color: #0b0b0b;
          text-decoration: none;
          font-family: ${syncopate.style.fontFamily};
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: -0.015em;
          clip-path: polygon(0 0, 100% 0, 100% 70%, 84% 100%, 0 100%);
          transition: transform 0.3s ease, background 0.3s ease;
        }

        .halide-cta-button:hover {
          background: var(--halide-accent);
          transform: translateY(-4px);
        }

        .halide-scroll-hint {
          position: absolute;
          bottom: 2.25rem;
          left: 50%;
          z-index: 3;
          width: 1px;
          height: 64px;
          background: linear-gradient(to bottom, rgba(239, 239, 237, 0.8), transparent);
          animation: halide-flow 2s infinite ease-in-out;
        }

        @keyframes halide-flow {
          0%, 100% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
        }

        @media (max-width: 1080px) {
          .halide-interface-grid {
            padding: 3rem 2rem 2.75rem;
          }

          .halide-canvas-stage {
            width: 760px;
            height: 475px;
            transform: translate3d(-24px, 18px, 0);
          }

          .halide-hero-title {
            margin-top: 2.25rem;
            font-size: clamp(3.5rem, 9vw, 6.25rem);
          }
        }

        @media (max-width: 840px) {
          .halide-interface-grid {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto 1fr auto;
            gap: 1.25rem;
            padding: 2rem 1.25rem 2.25rem;
          }

          .halide-meta {
            justify-self: start;
            text-align: left;
          }

          .halide-hero-title {
            margin-top: 0;
            max-width: 6.3ch;
            font-size: clamp(3rem, 12vw, 5rem);
          }

          .halide-footer-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
          }

          .halide-canvas-stage {
            width: min(90vw, 620px);
            height: min(56.25vw, 388px);
            transform: none;
          }
        }

        @media (max-width: 640px) {
          .halide-body,
          .halide-viewport {
            min-height: 46rem;
          }

          .halide-canvas-stage {
            width: min(92vw, 420px);
            height: min(57.5vw, 262px);
          }

          .halide-cta-button {
            min-width: 14rem;
          }
        }
      `}</style>

      <div className="halide-body">
        <svg style={{ position: "absolute", width: 0, height: 0 }}>
          <filter id="halide-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </svg>

        <div className="halide-grain" style={{ filter: "url(#halide-grain)" }} />

        <div className="halide-interface-grid">
          <div className={cn("halide-brand", syncopate.className)}>HALIDE_CORE</div>
          <div className="halide-meta">
            <div>LATITUDE: 34.0522{"\u00B0"} N</div>
            <div>FOCAL DEPTH: 80MM</div>
          </div>

          <h1 className="halide-hero-title">
            SILVER
            <br />
            SULPHIDE
          </h1>

          <div className="halide-footer-row">
            <div className="halide-archive">
              <p>[ ARCHIVE 2024 ]</p>
              <p>SURFACE TENSION & TOPOGRAPHICAL LIGHT</p>
            </div>

            <a href="#" className="halide-cta-button">
              EXPLORE DEPTH
            </a>
          </div>
        </div>

        <div className="halide-viewport">
          <div className="halide-canvas-stage">
            <div className="halide-canvas-3d" ref={canvasRef}>
              <div
                className="halide-layer halide-layer-1"
                ref={(element) => {
                  layersRef.current[0] = element;
                }}
              />
              <div
                className="halide-layer halide-layer-2"
                ref={(element) => {
                  layersRef.current[1] = element;
                }}
              />
              <div
                className="halide-layer halide-layer-3"
                ref={(element) => {
                  layersRef.current[2] = element;
                }}
              />
              <div className="halide-contours" />
            </div>
          </div>
        </div>

        <div className="halide-scroll-hint" />
      </div>
    </>
  );
}
