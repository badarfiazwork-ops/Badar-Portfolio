import { site } from "@/content/site";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Contact</h2>
          <p className="lead">If you have a role, a project or a question about my work, write to me.</p>
          <ul className="contact-links">
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.linkedin}>LinkedIn</a></li>
            <li><a href={site.github}>GitHub</a></li>
            <li><a href={site.resume} target="_blank" rel="noopener">Resume (PDF)</a></li>
          </ul>
        </div>
        <ContactForm />
      </div>
      <footer className="wrap footer">
        <p>{site.name}, {site.location}</p>
        <a href="#top">Back to top</a>
      </footer>
    </section>
  );
}
