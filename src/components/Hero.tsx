import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { site } from "@/lib/site";
import { CountUp } from "./home/CountUp";
import { Terminal } from "./home/Terminal";
import { LatestPostCard } from "./home/LatestPostCard";
import "./site-tweaks.css";
import "./home/home.css";

const stats = [
  ["1,496+", "registered users"],
  ["1,161+", "exams completed"],
  ["₦6.8M+", "processed via Paystack"],
];

export function Hero() {
  return (
    <section id="hero">
      <div className="hero-copy">
        <span className="hero-tag">Available for opportunities</span>
        <h1 className="hero-name">
          Olanrewaju<br /><span>Basit.</span>
        </h1>
        <p className="hero-title">Full-Stack Developer · Web &amp; Mobile</p>
        <p className="hero-desc">
          I build real systems: authentication flows, manuscript workflows, exam
          platforms and mobile apps. Based in Lagos, Nigeria. Currently a
          student at LASU and the builder behind HDW.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">See my work</a>
          <a href={site.hire} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Hire me</a>
          <Link href="/blog" className="btn btn-outline">Read the blog <LuArrowRight aria-hidden /></Link>
          <a href={site.cv} download className="btn btn-outline">Download CV</a>
        </div>
        <dl className="hero-stats">
          {stats.map(([value, label]) => (
            <div className="stat" key={label}>
              <dt><CountUp value={value} /></dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="hero-side">
        <Terminal />
        <LatestPostCard />
      </div>
    </section>
  );
}
