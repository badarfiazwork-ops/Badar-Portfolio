import { expertise } from "@/content/expertise";

export function Expertise() {
  return (
    <section className="wrap section" id="expertise">
      <h2>Technical expertise</h2>
      <dl className="expertise">
        {expertise.map((row) => (
          <div key={row.area}>
            <dt>
              {row.area}
              <span>{row.note}</span>
            </dt>
            <dd>
              <ul>
                {row.tech.map((tech) => (
                  <li key={tech.name}>
                    {tech.path && (
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={tech.path} /></svg>
                    )}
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
