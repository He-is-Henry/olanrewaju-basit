import type { IconType } from "react-icons";
import { LuTrophy, LuMedal, LuUsers } from "react-icons/lu";
import { SectionHeading } from "./SectionHeading";
import "./site-tweaks.css";

const items: [IconType, string, string][] = [
  [LuTrophy, "Cohort top performer", "Graduated first overall in the Edu-Champs 3.0 frontend development cohort."],
  [LuMedal, "Coding contest winner", "Placed first for two consecutive weeks in the Edu-Champs 3.0 coding leaderboard challenge."],
  [LuUsers, "Leadership", "Class coordinator (Head of Class) at LASU for 3+ years. Led hackathon teams: RehabLens (team of 4) and Recalli (team of 3)."],
];

export function Achievements() {
  return (
    <section id="achievements">
      <SectionHeading index="05" label="Recognition" title="Achievements" />
      <div className="achievements-grid">
        {items.map(([Icon, title, desc]) => (
          <div className="achievement-card reveal" key={title}>
            <div className="achievement-icon"><Icon aria-hidden /></div>
            <h3 className="achievement-title">{title}</h3>
            <p className="achievement-desc">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
