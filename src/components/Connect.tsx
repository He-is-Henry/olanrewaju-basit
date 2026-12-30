import { site } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";

export function Connect() {
  return (
    <section id="connect">
      <SectionHeading index="06" label="Contact" title="Let's work together" />
      <p className="connect-desc">
        Open to freelance projects, internships and collaboration. If you need
        something built properly, reach out.
      </p>
      <div className="connect-buttons">
        <a href={site.hire} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Hire me</a>
        <a href={site.reachOut} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Reach out</a>
        <a href={`mailto:${site.email}`} className="btn btn-outline">Email me</a>
      </div>
      <div className="social-links">
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="social-link">↗ GitHub</a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">↗ LinkedIn</a>
        <a href={site.selar} target="_blank" rel="noopener noreferrer" className="social-link">↗ Support HDW</a>
      </div>
    </section>
  );
}