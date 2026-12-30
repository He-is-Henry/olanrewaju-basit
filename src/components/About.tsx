import { site } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";
import { GithubActivity } from "./GithubActivity";
import "./home/home.css";

const details: [string, string, string?][] = [
  ["Location", "Lagos, Nigeria"],
  ["Education", "BSc Project Management · LASU · 400L"],
  ["Focus", "Backend architecture · Auth systems · Mobile"],
  ["Currently learning", "Python · Advanced DB design"],
  ["GitHub", "He-is-Henry", site.github],
];

export function About() {
  return (
    <section id="about">
      <SectionHeading index="01" label="About" title="Who I am" />
      <div className="about-grid reveal">
        <div className="about-text">
          <p>
            I&apos;m a full-stack developer building secure platforms with real
            users: authentication, payment flows, manuscript submission
            workflows and live domains. Alongside my own products, I build
            client projects under HDW.
          </p>
          <p>
            I care about architecture. Clean backends, secure auth, good UX on
            mobile. I think about what could break before it does.
          </p>
          <p>
            I also lead teams. I was lead developer on Recalli, a memory game
            for dementia patients, and built RehabLens with a team of four. I
            have served as class coordinator (Head of Class) at LASU for over
            three years. Right now I&apos;m working on Nexus, a real-time
            messaging app, and growing HDW (Henry&apos;s Digital Workshop).
          </p>
        </div>
        <div className="about-side">
          {details.map(([label, value, href]) => (
            <div className="detail-item" key={label}>
              <span className="detail-label">{label}</span>
              <span className="detail-value">
                {href ? <a href={href} target="_blank" rel="noopener noreferrer">{value}</a> : value}
              </span>
            </div>
          ))}
        </div>
      </div>
      <GithubActivity />
    </section>
  );
}