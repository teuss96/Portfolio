"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { type ElementType, useMemo, useRef } from "react";

import { cn } from "@/lib/utils";

type CharacterProps = {
  char: string;
  index: number;
  centerIndex: number;
  scrollYProgress: MotionValue<number>;
  accentClassName?: string;
};

type TriggerStart = `${number}%` | `${number}px` | `${number}vh`;

export interface AnimatedScrollTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  accentClassName?: string;
  triggerStart?: TriggerStart;
}

export const CharacterV1 = ({
  char,
  index,
  centerIndex,
  scrollYProgress,
  accentClassName,
}: CharacterProps) => {
  const isSpace = char === " ";
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(scrollYProgress, [0, 1], [distanceFromCenter * 24, 0]);
  const rotateX = useTransform(
    scrollYProgress,
    [0, 1],
    [distanceFromCenter * 18, 0],
  );
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.75, 1]);

  return (
    <motion.span
      aria-hidden="true"
      className={cn(
        "inline-block will-change-transform",
        accentClassName,
        isSpace && "w-[0.32em]",
      )}
      style={isSpace ? undefined : { x, rotateX, opacity }}
    >
      {isSpace ? "\u00A0" : char}
    </motion.span>
  );
};

export function AnimatedScrollText({
  text,
  as: Tag = "span",
  className,
  accentClassName,
  triggerStart = "85%",
}: AnimatedScrollTextProps) {
  const targetRef = useRef<HTMLSpanElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const startOffset = `start ${triggerStart}` as const;

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: [startOffset, "start 35%"],
  });

  const characters = useMemo(() => Array.from(text), [text]);
  const centerIndex = Math.floor(characters.length / 2);

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      <span
        ref={targetRef}
        aria-label={text}
        className="inline-block"
        style={{ perspective: "900px" }}
      >
        {characters.map((char, index) => (
          <CharacterV1
            key={`${char}-${index}`}
            char={char}
            index={index}
            centerIndex={centerIndex}
            scrollYProgress={scrollYProgress}
            accentClassName={accentClassName}
          />
        ))}
      </span>
    </Tag>
  );
}
