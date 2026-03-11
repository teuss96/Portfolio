'use client';

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const glassButtonVariants = cva(
  "relative isolate all-unset cursor-pointer rounded-full transition-all",
  {
    variants: {
      size: {
        default: "text-base font-medium",
        sm: "text-sm font-medium",
        lg: "text-lg font-medium",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

const glassButtonTextVariants = cva(
  "glass-button-text relative block select-none tracking-tighter",
  {
    variants: {
      size: {
        default: "px-6 py-3.5",
        sm: "px-4 py-2",
        lg: "px-8 py-4",
        icon: "flex h-10 w-10 items-center justify-center",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof glassButtonVariants> {
  contentClassName?: string;
}

const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, children, size, contentClassName, ...props }, ref) => {
    return (
      <div className={cn("glass-button-wrap cursor-pointer rounded-full", className)}>
        <button
          className={cn("glass-button", glassButtonVariants({ size }))}
          ref={ref}
          {...props}
        >
          <span className={cn(glassButtonTextVariants({ size }), contentClassName)}>
            {children}
          </span>
        </button>
        <div className="glass-button-shadow rounded-full" />

        <style jsx>{`
          .glass-button-wrap {
            position: relative;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 1px;
            background: linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.42) 0%,
              rgba(255, 255, 255, 0.12) 28%,
              rgba(255, 255, 255, 0.08) 100%
            );
            box-shadow:
              0 18px 48px rgba(4, 10, 20, 0.42),
              inset 0 1px 0 rgba(255, 255, 255, 0.28);
          }

          .glass-button {
            position: relative;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            border: 0;
            border-radius: 9999px;
            background:
              linear-gradient(180deg, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.04)),
              rgba(7, 13, 22, 0.72);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            color: rgba(248, 250, 252, 0.96);
            transform: translateY(0);
            transition:
              transform 180ms ease,
              background-color 180ms ease,
              box-shadow 180ms ease,
              color 180ms ease;
          }

          .glass-button::before {
            content: "";
            position: absolute;
            inset: 1px;
            border-radius: inherit;
            background: linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.2),
              rgba(255, 255, 255, 0.02) 42%,
              rgba(255, 255, 255, 0.08)
            );
            opacity: 0.9;
            pointer-events: none;
          }

          .glass-button::after {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: inherit;
            background: radial-gradient(
              circle at 50% 0%,
              rgba(255, 255, 255, 0.35),
              transparent 58%
            );
            opacity: 0.7;
            pointer-events: none;
          }

          .glass-button-text {
            z-index: 1;
            font-family: var(--font-bricolage), sans-serif;
            letter-spacing: -0.03em;
            color: inherit;
          }

          .glass-button-shadow {
            position: absolute;
            inset: auto 14% -10px;
            height: 16px;
            z-index: -1;
            background: radial-gradient(
              ellipse at center,
              rgba(125, 211, 252, 0.3),
              rgba(15, 23, 42, 0) 70%
            );
            filter: blur(12px);
            opacity: 0.9;
            transition: transform 180ms ease, opacity 180ms ease;
          }

          .glass-button:hover:not(:disabled) {
            transform: translateY(-1px);
            background:
              linear-gradient(180deg, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0.06)),
              rgba(9, 18, 29, 0.8);
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.34);
          }

          .glass-button:hover:not(:disabled) + .glass-button-shadow {
            transform: scale(1.04);
            opacity: 1;
          }

          .glass-button:active:not(:disabled) {
            transform: translateY(0);
          }

          .glass-button:focus-visible {
            outline: none;
            box-shadow:
              0 0 0 2px rgba(125, 211, 252, 0.78),
              0 0 0 8px rgba(125, 211, 252, 0.16);
          }

          .glass-button:disabled {
            cursor: not-allowed;
            opacity: 0.58;
          }
        `}</style>
      </div>
    );
  },
);

GlassButton.displayName = "GlassButton";

export { GlassButton, glassButtonVariants };
