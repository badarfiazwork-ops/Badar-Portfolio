import { journey } from "@/content/career";

/** Degree and certificates. Jobs are listed under Experience, so they are not repeated here. */
export function Journey() {
  const degrees = journey.filter((s) => s.kind === "study");
  // Newest first.
  const certificates = journey.filter((s) => s.kind === "certificate").reverse();

  return (
    <section className="wrap section" id="journey">
      <h2>Education and certificates</h2>
      <div className="study">
        <div>
          <h3>Degree</h3>
          <ul>
            {degrees.map((s) => (
              <li key={s.label}>
                <strong>{s.label}</strong>
                <span>{s.detail}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Certificates</h3>
          <ul>
            {certificates.map((s) => (
              <li key={s.label}>
                <strong>{s.label}</strong>
                <span>{s.detail.replace("Certificate, ", "")}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
