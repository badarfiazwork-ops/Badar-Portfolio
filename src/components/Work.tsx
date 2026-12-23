import { tameerContributions, tameerScreens, tameerStack } from "@/content/work";
import { FlowRunner } from "./FlowRunner";
import { More } from "./More";
import { Gap } from "./Gap";
import { Zoom } from "./Zoom";
import { Race } from "./Race";

const index = [
  { id: "tameer", name: "Tameer.ai", what: "Mobile app for construction" },
  // Hidden for now. Restore together with <Migration /> below.
  // { id: "migration", name: "Firebase to PostgreSQL", what: "Backend migration" },
  { id: "health", name: "Health Explorer AI", what: "Healthcare discovery, web" },
  { id: "n24", name: "N24 Arts", what: "Art collection, backend and admin" },
  { id: "finance", name: "Deep Finance", what: "Financial records" },
];

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="wrap work-intro">
        <h2 id="work-title">Selected work</h2>
        <ul className="work-index">
          {index.map((p) => (
            <li key={p.id} className={p.id}>
              <a href={`#${p.id}`}><strong>{p.name}</strong> <span>{p.what}</span></a>
            </li>
          ))}
        </ul>
      </div>
      <Tameer />
      {/* Firebase to PostgreSQL, hidden for now. */}
      {/* <Migration /> */}
      <HealthExplorer />
      <Arts />
      <DeepFinance />
    </section>
  );
}

function Tameer() {
  return (
    <article className="tameer" id="tameer">
      <div className="wrap">
        <div className="project-title">
          <h3>Tameer.ai</h3>
        </div>

        <ul className="screens" tabIndex={0} aria-label="App screenshots">
          {tameerScreens.map((s) => (
            <li key={s.id}>
              <Zoom
                className="phone"
                src={`/screens/${s.id}-840.webp`}
                srcSet={`/screens/${s.id}-480.webp 480w, /screens/${s.id}-840.webp 840w`}
                sizes="(max-width: 760px) 72vw, 380px"
                width={840}
                height={s.height}
                alt={s.alt}
              />
              <p>{s.caption}</p>
            </li>
          ))}
        </ul>

        <div className="tameer-head">
          <p className="lead">
            A mobile app for Pakistan’s construction industry. Building a house there means finding architects,
            contractors, skilled labour and materials. Tameer.ai puts them in one place, where people can search, compare
            and post a request for their project.
          </p>
          <p className="links">
            <a href="https://www.tameer.ai/">Visit tameer.ai</a>
            <a href="https://apps.apple.com/pk/app/tameer-ai/id6762259812">App Store</a>
            <a href="https://play.google.com/store/apps/details?id=com.tameerai.mobile">Google Play</a>
          </p>
        </div>

        <h4 className="sub">What I worked on</h4>
        <More label={`Show all ${tameerContributions.length} areas`}>
          <dl className="contributions">
            {tameerContributions.map((c) => (
              <div key={c.title}>
                <dt>{c.title}</dt>
                <dd>{c.body}</dd>
              </div>
            ))}
          </dl>
        </More>

        <h4 className="sub">How notifications reach a phone</h4>
        <p className="sub-note">I contributed to two paths: one reacts to activity, the other helps the team write campaigns.</p>
        <FlowRunner />

        <p className="built"><strong>Built with</strong> {tameerStack.join(", ")}</p>
        <p className="built">I also represented Tameer.ai at Build Asia 2026.</p>
      </div>
    </article>
  );
}

function Migration() {
  return (
    <article className="migration" id="migration">
      <div className="wrap">
        <h3>Moving from Firebase to PostgreSQL</h3>
        <Race />
        <div className="migration-text">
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
    </article>
  );
}

/** A desktop and a phone capture of a live site. */
function Shots({ name, id, caption }: { name: string; id: string; caption: string }) {
  return (
    <figure className="shots">
      <Zoom className="desk" src={`/shots/${id}-desk.jpg`} width={1440} height={900} alt={`${name} home page on a desktop screen`} />
      <Zoom className="mob" src={`/shots/${id}-mob.jpg`} width={600} height={1300} alt={`${name} home page on a phone`} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function HealthExplorer() {
  return (
    <article className="health" id="health">
      <div className="wrap health-grid">
        <div className="project-title">
          <h3>Health Explorer AI</h3>
        </div>
        <Shots name="Health Explorer AI" id="health" caption="The live site, captured in December 2026." />
        <div className="health-text">
          <p className="lead">
            A platform that uses AI to help people in the UAE and Saudi Arabia find doctors, clinics and wellness
            professionals.
          </p>
          <p>
            I worked on the web frontend. I completely redesigned the interface to work well on phones, rebuilt the code
            around reusable components, and connected it to the backend APIs. I also contributed to the doctor discovery
            workflow, the part of the product where someone goes from a need to a suitable doctor.
          </p>
          <p className="built"><strong>Built with</strong> React, Next.js, Ant Design</p>
          <p className="links"><a href="https://www.healthexplorer.ai/">Visit healthexplorer.ai</a></p>
        </div>
      </div>
    </article>
  );
}

function Arts() {
  return (
    <article className="n24" id="n24">
      <div className="wrap n24-grid">
        <div className="project-title">
          <h3>N24 Arts</h3>
        </div>
        <Shots
          name="N24 Arts"
          id="n24"
          caption="The public site, captured in December 2026."
        />
        <div className="n24-text">
          <p className="lead">A web app for showcasing, organizing and managing an art collection.</p>
          <p>
            I built the backend and the admin panel, where every artwork entry is managed. The project dates from May 2025.
          </p>
          <p className="built"><strong>Built with</strong> Firebase, Firestore, React, Vite, Material UI, Tailwind CSS</p>
          <p className="links"><a href="https://www.n24arts.com/">Visit n24arts.com</a></p>
        </div>
      </div>
    </article>
  );
}

const ledger = [
  { title: "Financial records", rows: ["Income", "Expenses", "Balances", "Transactions", "Historical statements"] },
  { title: "Employee finance tracking", rows: ["Salaries", "Bonuses", "Payment records", "Timelines"] },
];

const financeShots = [
  { id: "dashboard", height: 801, alt: "Deep Finance dashboard: balances in four currencies, balance trend and cash flow charts" },
  { id: "records", height: 688, alt: "Deep Finance account records, showing an expense entry" },
  { id: "employees", height: 688, alt: "Deep Finance employee table with salary and allowance columns" },
  { id: "bank", height: 688, alt: "Deep Finance form for preparing a bank document" },
];

function DeepFinance() {
  return (
    <article className="finance" id="finance">
      <div className="wrap finance-grid">
        <div className="project-title">
          <h3>Deep Finance</h3>
        </div>
        <figure className="finance-shots">
          {financeShots.map((f) => (
            <Zoom key={f.id} src={`/shots/finance-${f.id}.webp`} width={1470} height={f.height} alt={f.alt} />
          ))}
          <figcaption>Captured while signed in, December 2026. Select a screen to enlarge it.</figcaption>
        </figure>
        <div className="finance-text">
          <p className="lead">A financial management platform that keeps personal, household and work finances in one place.</p>
          <p>I worked on the financial records and contributed to employee finance tracking.</p>
          <p className="built"><strong>Built with</strong> Next.js, React, TypeScript, Firebase</p>
          <p className="links"><a href="https://finance.deepailogics.com/">Visit Deep Finance</a></p>
        </div>
        <div className="ledger">
          {ledger.map((l) => (
            <div key={l.title}>
              <h4>{l.title}</h4>
              <ul>{l.rows.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
