import { projects, statusLabel } from "@/data/projects";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects">
      <SectionHeading index="03" label="Work" title="Projects & platforms" />
      <div className="projects-grid">
        {projects.map((p) => (
          <article className="project-card reveal" key={p.slug}>
            <span className={`project-badge badge-${p.status}`}>{statusLabel[p.status]}</span>
            <h3 className="project-name">{p.name}</h3>
            <p className="project-desc">{p.summary}</p>
            <ul className="project-features">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <div className="project-stack">
              {p.stack.map((s) => <span className="stack-tag" key={s}>{s}</span>)}
            </div>
            {p.links.length > 0 && (
              <div className="project-links">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="project-link">
                    ↗ {l.label}
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
      <p className="projects-note">
        Plus client projects built under HDW. Most are private, so they aren&apos;t listed here.
      </p>
    </section>
  );
}