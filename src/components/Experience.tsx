import { jobs } from "@/content/career";
import { More } from "./More";

/** The large year appears once, at the first role of that year. */
const year = (period?: string) => period?.match(/\d{4}/)?.[0];

export function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title">Experience</h2>
        <ol className="jobs">
          {jobs.map((job, i) => (
            <li key={job.period}>
              <div className="job-when">
                {year(job.period) !== year(jobs[i - 1]?.period) && <p className="job-year" aria-hidden="true">{year(job.period)}</p>}
                <p>{job.period}</p>
              </div>
              <div>
                <h3>{job.role}</h3>
                <p className="job-company">{job.company}, Lahore</p>
                {job.points.length > 2 ? (
                  <More label={`Show all ${job.points.length} points`}>
                    <ul>
                      {job.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  </More>
                ) : (
                  <ul>
                    {job.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                )}
                <p className="built">{job.stack}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
