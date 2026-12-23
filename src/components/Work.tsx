import type { CSSProperties } from "react";
import { migration, notificationFlows, tameerContributions, tameerScreens, tameerStack } from "@/content/work";
import { Gap } from "./Gap";
import { Phone } from "./Phone";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">Selected work</h2>
      <Tameer />
      <Migration />
      <HealthExplorer />
      <Arts />
      <DeepFinance />
    </section>
  );
}

function Tameer() {
  return (
    <article className="tameer">
      <div className="wrap">
        <div className="project-head">
          <h3>Tameer.ai</h3>
          <p className="lead">
            A mobile app for Pakistan’s construction industry. Building a house there means finding architects,
            contractors, skilled labour and materials. Tameer.ai puts them in one place, where people can search, compare
            and post a request for their project.
          </p>
        </div>

        <ul className="screens">
          {tameerScreens.map((s) => (
            <li key={s.id}>
              <Phone id={s.id} height={s.height} alt={s.alt} sizes="(max-width: 700px) 66vw, 340px" />
              <p>{s.caption}</p>
            </li>
          ))}
        </ul>

        <div className="split">
          <h4>What I worked on</h4>
          <dl className="contributions">
            {tameerContributions.map((c) => (
              <div key={c.title}>
                <dt>{c.title}</dt>
                <dd>{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="split">
          <div>
            <h4>How notifications reach a phone</h4>
            <p>I contributed to two paths: one reacts to activity, the other helps the team write campaigns.</p>
          </div>
          <div className="flows">
            {notificationFlows.map((f) => (
              <div key={f.title} className="flow">
                <h5>{f.title}</h5>
                <p>{f.summary}</p>
                <ol>
                  {f.steps.map((s) => <li key={s}>{s}</li>)}
                </ol>
              </div>
            ))}
          </div>
        </div>

        <p className="stack"><strong>Built with</strong> {tameerStack.join(", ")}</p>
        <p className="aside">I also represented Tameer.ai at Build Asia 2026.</p>
        <p className="project-links">
          <a href="https://www.tameer.ai/">Visit tameer.ai</a>
          <a href="https://apps.apple.com/pk/app/tameer-ai/id6762259812">App Store</a>
          <a href="https://play.google.com/store/apps/details?id=com.tameerai.mobile">Google Play</a>
        </p>
      </div>
    </article>
  );
}

function Migration() {
  const max = Math.max(...migration.map((m) => m.ms));
  return (
    <article className="wrap section">
      <div className="project">
        <h3>Moving from Firebase to PostgreSQL</h3>
        <div className="prose">
          <p className="lead">
            Firebase served one of our products well in its first year. As it grew, large datasets and deeply nested
            subcollections slowed it down.
          </p>
          <p>
            We migrated the backend to PostgreSQL and cut the average response time by 85%. The product was built with
            Next.js, React Native, TypeScript and Firebase.
          </p>
          <Gap>which product this was, and which part of the migration was yours.</Gap>
        </div>
      </div>
      <dl className="bars" aria-label="Average response time">
        {migration.map((m) => (
          <div key={m.label}>
            <dt>{m.label}</dt>
            <dd style={{ "--size": `${(m.ms / max) * 100}%` } as CSSProperties}>{m.text}</dd>
          </div>
        ))}
      </dl>
      <p className="stack">Average response time</p>
    </article>
  );
}

function HealthExplorer() {
  return (
    <article className="wrap section project">
      <div>
        <img className="project-logo" src="/logos/health-explorer.webp" width={456} height={182} alt="Health Explorer logo" loading="lazy" />
        <h3>Health Explorer AI</h3>
        <p className="stack"><strong>Built with</strong> React, Next.js, Ant Design</p>
        <p className="project-links"><a href="https://www.healthexplorer.ai/">Visit healthexplorer.ai</a></p>
      </div>
      <div className="prose">
        <p className="lead">
          A platform that uses AI to help people in the UAE and Saudi Arabia find doctors, clinics and wellness
          professionals.
        </p>
        <p>
          I worked on the web frontend. I completely redesigned the interface to work well on phones, rebuilt the code
          around reusable components, and connected it to the backend APIs. I also contributed to the doctor discovery
          workflow, the part of the product where someone goes from a need to a suitable doctor.
        </p>
        <Gap>screenshots, ideally one screen before and after your redesign.</Gap>
      </div>
    </article>
  );
}

function Arts() {
  return (
    <article className="wrap section project">
      <div>
        <img className="project-logo mark" src="/logos/n24-arts.webp" width={245} height={240} alt="N24 Arts logo" loading="lazy" />
        <h3>N24 Arts</h3>
        <p className="stack"><strong>Built with</strong> Firebase, Firestore, React, Vite, Material UI, Tailwind CSS</p>
        <p className="project-links"><a href="https://www.n24arts.com/">Visit n24arts.com</a></p>
      </div>
      <div className="prose">
        <p className="lead">A web app for showcasing, organizing and managing an art collection.</p>
        <p>
          I built the backend and the admin panel, where every artwork entry is managed. Haidar Fiaz built the public
          frontend. We made it in May 2025.
        </p>
      </div>
    </article>
  );
}

function DeepFinance() {
  return (
    <article className="wrap section project">
      <div>
        <h3>Deep Finance</h3>
        <p className="stack"><strong>Built with</strong> Next.js, React, TypeScript, Firebase</p>
      </div>
      <div className="prose">
        <p className="lead">
          A financial management platform that keeps personal, household and work finances in one place.
        </p>
        <p>
          I worked on the financial records, covering income, expenses, balances, transactions and historical statements,
          and contributed to employee finance tracking: salaries, bonuses, payment records and timelines.
        </p>
      </div>
    </article>
  );
}
