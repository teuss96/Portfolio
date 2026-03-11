"use client";

import { cn } from "@/lib/utils";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { HoverButton } from "@/components/ui/hover-button";
import { SocialIcons } from "@/components/ui/social-icons";

export default function DemoOne() {
  return (
    <DottedSurface className="size-full">
      <div className="relative z-10 flex min-h-screen w-full items-center justify-center px-6 py-16">
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -top-10 left-1/2 size-full -translate-x-1/2 rounded-full",
            "bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent_50%)]",
            "blur-[30px]",
          )}
        />
        <div className="pointer-events-auto relative z-20 flex max-w-3xl flex-col items-center gap-7 text-center">
          <SocialIcons />
          <h1 className="font-display text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
            Vamos dar vida à sua ideia?
          </h1>
          <HoverButton
            href="https://w.app/uvqway"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg text-white sm:text-xl"
          >
            Conecte-se
          </HoverButton>
        </div>
      </div>
    </DottedSurface>
  );
}
