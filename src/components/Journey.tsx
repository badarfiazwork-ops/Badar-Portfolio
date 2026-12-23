import type { CSSProperties } from "react";
import { journey } from "@/content/career";
import { Gap } from "./Gap";

const monthIndex = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + m - 1;
};

const start = monthIndex("2022-09");
const now = new Date();
const end = now.getFullYear() * 12 + now.getMonth() + 1;
const pct = (months: number) => `${((months / (end - start)) * 100).toFixed(2)}%`;

const years: number[] = [];
for (let y = 2023; y * 12 < end; y++) years.push(y);

/** Education, certificates and jobs drawn on one time scale. */
export function Journey() {
  return (
    <section className="wrap section" id="journey">
      <h2>Education and journey</h2>
      <p className="lead journey-lead">I studied and worked in parallel. The degree ran alongside two internships and my first developer roles.</p>
      <Gap>confirm your degree dates and CGPA. The chart uses your CV. LinkedIn says Oct 2022 to Aug 2026, CGPA 3.55.</Gap>
      <div className="journey">
        <div className="years" aria-hidden="true">
          {years.map((y) => <span key={y} style={{ left: pct(y * 12 - start) }}>{y}</span>)}
        </div>
        <ol>
          {journey.map((s) => {
            const from = monthIndex(s.from);
            const to = s.to ? monthIndex(s.to) + 1 : end;
            // Late entries anchor their label to the right so it never leaves the chart.
            const late = (from - start) / (end - start) > 0.42;
            const style = { "--from": pct(from - start), "--to": pct(end - to), "--size": pct(to - from) } as CSSProperties;
            return (
              <li key={s.label} className={`${s.kind}${late ? " late" : ""}`} style={style}>
                <p><strong>{s.label}</strong> <span>{s.detail}</span></p>
                <i aria-hidden="true" />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
