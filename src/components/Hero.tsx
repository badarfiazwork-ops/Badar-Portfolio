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
            I build web and mobile applications with React, Next.js, React Native, TypeScript and Node.js, taking them
            from design to production. My experience covers responsive interfaces, REST APIs and backend services,
            relational and NoSQL databases, performance optimization and Claude API features.
          </p>
          <div className="actions">
            <a className="button solid" href="#work">View my work</a>
            <a className="button" href={site.resume} target="_blank" rel="noopener">Download resume</a>
          </div>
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
