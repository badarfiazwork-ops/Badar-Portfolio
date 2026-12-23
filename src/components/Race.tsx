"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { migration } from "@/content/work";

/** Fills each bar over its real response time, so the difference can be felt. */
export function Race() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setRun(1);
      seen.disconnect();
    }, { threshold: 0.6 });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div className="race" ref={ref}>
      <dl aria-label="Average response time">
        {migration.map((m) => (
          <div key={m.label}>
            <dt>{m.label}</dt>
            <dd>
              <strong>{m.text}</strong>
              <i key={run} className={run ? "go" : undefined} style={{ "--ms": `${m.ms}ms` } as CSSProperties} aria-hidden="true" />
            </dd>
          </div>
        ))}
      </dl>
      <p>Average response time. Each line fills in the time it stands for.</p>
      <button type="button" className="button light" onClick={() => setRun(run + 1)}>Race them again</button>
    </div>
  );
}
