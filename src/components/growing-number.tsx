"use client";

import { useEffect, useRef } from "react";

const TICK_MS = 100;
const STEP = 13;
const LIMIT = 10_000_000;

const format = (value: number) => {
  const digits = String(value).padStart(7, "0");
  return `${digits.slice(0, 3)}-${digits.slice(3)}`;
};

/**
 * Example order number that keeps counting up. Decorative only. It writes
 * straight to the page so the surrounding demo doesn't re-render each tick.
 */
export function GrowingNumber({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const value = useRef(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;

    const tick = () => {
      if (reduced.matches || document.documentElement.dataset.motion === "off")
        return;
      value.current = (value.current + STEP) % LIMIT;
      element.textContent = format(value.current);
    };

    // Count only while the number is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(tick, TICK_MS);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <b ref={ref} className={`inline-block tabular-nums ${className}`}>
      {format(0)}
    </b>
  );
}
