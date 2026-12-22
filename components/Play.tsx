"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

/* Plays its children's CSS animations once they scroll into view. Without JS, or with
   reduced motion, everything simply renders in its final state. */
export default function Play({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "waiting" | "in">("static");
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setState("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("in");
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-play={state}>
      <div key={run}>{children}</div>
      {state === "in" && (
        <button type="button" className="play-again" onClick={() => setRun(run + 1)}>
          Replay
        </button>
      )}
    </div>
  );
}
