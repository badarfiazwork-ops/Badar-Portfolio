"use client";

import { useEffect, useState } from "react";
import { notificationFlows } from "@/content/work";

/** The two notification paths; each can be stepped through on demand. */
export function FlowRunner() {
  return (
    <div className="flows">
      {notificationFlows.map((f) => <Flow key={f.title} {...f} />)}
    </div>
  );
}

function Flow({ title, summary, steps }: (typeof notificationFlows)[number]) {
  const [at, setAt] = useState(-1);
  const running = at >= 0 && at < steps.length - 1;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setAt(at + 1), 650);
    return () => clearTimeout(timer);
  }, [at, running]);

  return (
    <div className="flow">
      <div className="flow-head">
        <h4>{title}</h4>
        <p>{summary}</p>
        <button type="button" className="button light" aria-disabled={running} onClick={() => running || setAt(0)}>
          {running ? "Running" : "Run this path"}
        </button>
      </div>
      <ol>
        {steps.map((s, i) => <li key={s} className={i <= at ? "on" : undefined}>{s}</li>)}
      </ol>
    </div>
  );
}
