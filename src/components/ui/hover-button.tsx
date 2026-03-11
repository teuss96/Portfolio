"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type SharedHoverButtonProps = {
  children: React.ReactNode;
  className?: string;
};

type HoverButtonAsButtonProps = SharedHoverButtonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type HoverButtonAsAnchorProps = SharedHoverButtonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type HoverButtonProps = HoverButtonAsButtonProps | HoverButtonAsAnchorProps;

function HoverButtonBase({
  className,
  children,
  ...props
}: HoverButtonProps) {
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const anchorRef = React.useRef<HTMLAnchorElement>(null);
  const [isListening, setIsListening] = React.useState(false);
  const [circles, setCircles] = React.useState<
    Array<{
      id: number;
      x: number;
      y: number;
      color: string;
      fadeState: "in" | "out" | null;
    }>
  >([]);
  const lastAddedRef = React.useRef(0);

  const elementRef =
    "href" in props && props.href ? anchorRef : buttonRef;

  const createCircle = React.useCallback(
    (x: number, y: number) => {
      const buttonWidth = elementRef.current?.offsetWidth || 0;
      const xPos = buttonWidth === 0 ? 0.5 : x / buttonWidth;
      const color = `linear-gradient(to right, var(--circle-start) ${
        xPos * 100
      }%, var(--circle-end) ${xPos * 100}%)`;

      setCircles((prev) => [
        ...prev,
        { id: Date.now() + Math.random(), x, y, color, fadeState: null },
      ]);
    },
    [elementRef],
  );

  const handlePointerMove = React.useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (!isListening) return;

      const currentTime = Date.now();
      if (currentTime - lastAddedRef.current > 100) {
        lastAddedRef.current = currentTime;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        createCircle(x, y);
      }
    },
    [createCircle, isListening],
  );

  const handlePointerEnter = React.useCallback(() => {
    setIsListening(true);
  }, []);

  const handlePointerLeave = React.useCallback(() => {
    setIsListening(false);
  }, []);

  React.useEffect(() => {
    const timeouts: number[] = [];

    circles.forEach((circle) => {
      if (!circle.fadeState) {
        timeouts.push(
          window.setTimeout(() => {
            setCircles((prev) =>
              prev.map((item) =>
                item.id === circle.id ? { ...item, fadeState: "in" } : item,
              ),
            );
          }, 0),
        );

        timeouts.push(
          window.setTimeout(() => {
            setCircles((prev) =>
              prev.map((item) =>
                item.id === circle.id ? { ...item, fadeState: "out" } : item,
              ),
            );
          }, 1000),
        );

        timeouts.push(
          window.setTimeout(() => {
            setCircles((prev) => prev.filter((item) => item.id !== circle.id));
          }, 2200),
        );
      }
    });

    return () => {
      timeouts.forEach((timeout) => window.clearTimeout(timeout));
    };
  }, [circles]);

  const commonProps = {
    className: cn(
      "pointer-events-auto relative z-20 inline-flex items-center justify-center isolate overflow-hidden rounded-3xl px-8 py-3",
      "cursor-pointer text-base leading-6 font-medium text-foreground no-underline",
      "bg-[rgba(43,55,80,0.1)] backdrop-blur-lg",
      "focus-visible:outline-none",
      "before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:rounded-[inherit]",
      "before:shadow-[inset_0_0_0_1px_rgba(170,202,255,0.2),inset_0_0_16px_0_rgba(170,202,255,0.1),inset_0_-3px_12px_0_rgba(170,202,255,0.15),0_1px_3px_0_rgba(0,0,0,0.50),0_4px_12px_0_rgba(0,0,0,0.45)]",
      "before:mix-blend-multiply before:transition-transform before:duration-300 before:content-['']",
      "active:before:scale-[0.975]",
      className,
    ),
    onPointerMove: handlePointerMove,
    onPointerEnter: handlePointerEnter,
    onPointerLeave: handlePointerLeave,
    style: {
      "--circle-start": "var(--tw-gradient-from, #a0d9f8)",
      "--circle-end": "var(--tw-gradient-to, #3a5bbf)",
    } as React.CSSProperties,
  };

  const content = (
    <>
      {circles.map(({ id, x, y, color, fadeState }) => (
        <div
          key={id}
          className={cn(
            "pointer-events-none absolute z-[-1] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full blur-lg transition-opacity duration-300",
            fadeState === "in" && "opacity-75",
            fadeState === "out" && "opacity-0 duration-[1.2s]",
            !fadeState && "opacity-0",
          )}
          style={{
            left: x,
            top: y,
            background: color,
          }}
        />
      ))}
      {children}
    </>
  );

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props as HoverButtonAsAnchorProps;

    return (
      <a ref={anchorRef} href={href} {...anchorProps} {...commonProps}>
        {content}
      </a>
    );
  }

  const buttonProps = props as HoverButtonAsButtonProps;

  return (
    <button ref={buttonRef} {...buttonProps} {...commonProps}>
      {content}
    </button>
  );
}

export const HoverButton = HoverButtonBase;
