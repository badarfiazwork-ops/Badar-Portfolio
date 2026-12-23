import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Phone } from "./Phone";

/** `y` and `x` are positions on the screenshot, in percent of its height and width. */
const notes = [
  { y: 13.1, x: 86.5, title: "Push notifications", body: "Triggered by user activity and sent through Firebase Cloud Messaging." },
  { y: 38, x: 58, title: "Ad banners", body: "Size, styling and placement are controlled by admins." },
  { y: 57.5, x: 70, title: "Reusable components", body: "Shared across screens, with caching to keep them responsive." },
];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1>{site.name}</h1>
          <p className="hero-title">{site.title}</p>
          <p className="hero-intro">
            I take apps from design to production: React Native and Next.js in front, and the APIs, databases,
            notifications and AI features behind them.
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
        <div className="anatomy" role="group" aria-label="Parts of the Tameer.ai app I have worked on">
          <Phone
            id="home"
            height={1752}
            alt="Tameer.ai home screen with search, promotional banners and a list of top profiles and stores"
            sizes="(max-width: 700px) 56vw, 400px"
            priority
          />
          <ul>
            {notes.map((n) => (
              <li key={n.title} style={{ "--y": `${n.y}%`, "--x": n.x / 100 } as CSSProperties}>
                <strong>{n.title}</strong>
                <span>{n.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
