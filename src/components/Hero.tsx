import { site } from "@/content/site";
import { XrayPhone } from "./XrayPhone";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <h1><span>Badar</span> <span>Fiaz</span></h1>
        <div className="hero-text">
          <p className="hero-title">{site.title}</p>
          <p className="hero-intro">
            I take apps from design to production: React Native and Next.js in front, and the APIs, databases,
            notifications and AI features behind them.
          </p>
          <div className="actions">
            <a className="button solid" href="#work">View my work</a>
            <a className="button" href={site.resume} target="_blank" rel="noopener">Download resume</a>
          </div>
          <p className="hero-intro more">
            On Tameer.ai, an app for Pakistan’s construction industry, my work has covered screen design in Figma,
            TypeScript development, the PostgreSQL, Firebase and GraphQL backend, CI/CD and Claude API features.
          </p>
          <p className="hero-links">
            <a href={site.linkedin}>LinkedIn</a>
            <a href={site.github}>GitHub</a>
            <span>{site.location}</span>
          </p>
        </div>
        <XrayPhone />
      </div>
    </section>
  );
}
