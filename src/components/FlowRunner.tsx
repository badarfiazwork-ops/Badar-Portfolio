"use client";

import { useEffect, useRef, useState } from "react";
import { notificationFlows } from "@/content/work";

/** Time spent on each step, and the extra beats the finished path is held before restarting. */
const STEP_MS = 1600;
const HOLD = 2;

/** The two notification paths, filling step by step in a slow loop. */
export function FlowRunner() {
  return (
    <div className="flows">
      {notificationFlows.map((f) => <Flow key={f.title} {...f} />)}
    </div>
  );
}

function Flow({ title, summary, steps }: (typeof notificationFlows)[number]) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);

  // Only run while on screen.
  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || held) return;
    const timer = setInterval(() => setAt((n) => (n + 1) % (steps.length + HOLD)), STEP_MS);
    return () => clearInterval(timer);
  }, [seen, held, steps.length]);

  return (
    // Resting a pointer or finger on a path pauses it.
    <div className="flow" ref={ref} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <div className="flow-head">
        <h4>{title}</h4>
        <p>{summary}</p>
      </div>
      <ol>
        {steps.map((s, i) => <li key={s} className={seen && i <= at ? "on" : undefined}>{s}</li>)}
      </ol>
    </div>
  );
}
