import { Zoom } from "./Zoom";

const facts = [
  ["Based in", "Lahore, Pakistan"],
  ["Focus", "Mobile and web apps, from design to production"],
  ["Main tools", "React Native, Next.js, TypeScript, Node.js, PostgreSQL, Firebase"],
  ["AI work", "Claude API features, including notification drafts on Tameer.ai"],
  ["Education", "BSc Computer Science, CGPA 3.56 of 4.00"],
  ["Events", "Represented Tameer.ai at Build Asia 2026"],
];

export function About() {
  return (
    <section className="wrap about" id="about" aria-labelledby="about-title">
      <h2 id="about-title">About</h2>
      <p className="about-statement">
        I don’t treat work as a frontend task or a backend task. I try to understand the complete system first,
        question my own approach, and look for a better way to build it.
      </p>
      <div className="about-me">
        <Zoom className="portrait" src="/badar-portrait.webp" width={1000} height={1000} alt="Portrait of Badar Fiaz" />
      </div>
      <div className="about-body">
        <p>
          I started on the frontend, with React and then Next.js. As the product grew I took on more of it: designing
          screens in Figma, building the mobile app, working on the backend, connecting the admin panel, and getting it
          all to production. That changed how I approach a problem.
        </p>
        <p className="about-aside">
          I was born and raised in the United Arab Emirates and finished my computer science degree at The University of
          Lahore in 2026. Away from the screen, I ride and customize bikes.
        </p>
        <dl className="about-facts">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
