"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type InspectedWordProps = {
  words: string[];
  interval?: number;
};

/**
 * Rotating word framed like an element picked in DevTools. The label shows the
 * real rendered size, so it changes with every word and viewport.
 */
const InspectedWord = ({ words, interval = 4000 }: InspectedWordProps) => {
  const textRef = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [shouldReduceMotion, isPaused, interval, words.length]);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;
    const observer = new ResizeObserver(() =>
      setSize({ width: element.offsetWidth, height: element.offsetHeight }),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span className="sr-only">{words.join(", ")} </span>
      <motion.span
        aria-hidden
        className="outline-primary bg-primary/10 relative mt-[0.14em] inline-block outline-2"
        initial={false}
        animate={size ? { width: size.width } : undefined}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onPointerEnter={() => setIsPaused(true)}
        onPointerLeave={() => setIsPaused(false)}
      >
        <span ref={textRef} className="inline-block px-[0.12em] whitespace-nowrap">
          <motion.span
            key={words[index]}
            className="inline-block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {words[index]}
          </motion.span>
        </span>
        {size && (
          <span className="bg-primary text-primary-foreground absolute top-full -left-0.5 mt-0.5 px-2 py-1 text-xs leading-none font-medium tracking-normal whitespace-nowrap [font-stretch:100%] tabular-nums md:text-sm md:leading-none">
            {size.width} × {size.height}
          </span>
        )}
      </motion.span>
    </>
  );
};

export default InspectedWord;
