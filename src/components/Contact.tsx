import { site } from "@/content/site";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">Write to me</h2>
        <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
        <div className="contact-grid">
          <div>
            <p className="lead">If you have a role, a project or a question about my work, write to me.</p>
            <ul className="contact-links">
              <li><a href={site.linkedin}>LinkedIn</a></li>
              <li><a href={site.github}>GitHub</a></li>
              <li><a href={site.resume} target="_blank" rel="noopener">Resume (PDF)</a></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </div>
      <footer className="wrap footer">
        <p>{site.name}, {site.location}</p>
        <a href="#top">Back to top</a>
      </footer>
    </section>
  );
}
