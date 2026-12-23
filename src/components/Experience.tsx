import { jobs } from "@/content/career";

export function Experience() {
  return (
    <section className="wrap section" id="experience">
      <h2>Experience</h2>
      <ol className="jobs">
        {jobs.map((job) => (
          <li key={job.period}>
            <p className="job-period">{job.period}</p>
            <div className="job-title">
              <h3>{job.role}</h3>
              <p>{job.company}, Lahore</p>
            </div>
            <div className="prose">
              <ul>
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className="stack">{job.stack}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
