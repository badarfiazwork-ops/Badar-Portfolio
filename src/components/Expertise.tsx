import { expertise } from "@/content/expertise";

/** From the screen inward. */
const order = ["Mobile", "Web", "State", "Backend and APIs", "Databases and cloud", "AI integration", "Tools and testing"];

export function Expertise() {
  const rows = order.flatMap((area) => expertise.filter((e) => e.area === area));
  return (
    <section className="wrap expertise" id="expertise" aria-labelledby="expertise-title">
      <h2 id="expertise-title">Technical expertise</h2>
      <p className="section-lead">Listed from the screen inward, then the tools around it all.</p>
      <dl>
        {rows.map((row) => (
          <div key={row.area}>
            <dt>
              {row.area}
              <span>{row.note}</span>
            </dt>
            <dd>
              <ul>
                {row.tech.map((tech) => (
                  <li key={tech.name}>
                    {tech.path && <svg viewBox="0 0 24 24" aria-hidden="true"><path d={tech.path} /></svg>}
                    {tech.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
