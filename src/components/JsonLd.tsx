import { site } from "@/lib/site";

/** Person + HDW + WebSite structured data, rendered once from the footer (so on every page). */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: "Olanrewaju Basit",
        alternateName: ["Basit", "Henry", "He-is-Henry", "Olanrewaju Basit Oluwanifemi"],
        url: site.url,
        jobTitle: "Full-Stack Developer",
        description:
          "Full-stack developer in Lagos, Nigeria. Built DomainJournals.com and DSDHJ.ng, and leads teams on Recalli and RehabLens.",
        address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Lagos State University" },
        knowsAbout: ["Full-stack development", "Node.js", "NestJS", "Next.js", "React Native", "MongoDB", "Authentication systems"],
        worksFor: { "@id": `${site.url}/#hdw` },
        sameAs: [site.github, site.linkedin, "https://domainjournals.com", "https://dsdhj.ng"],
      },
      {
        "@type": "Organization",
        "@id": `${site.url}/#hdw`,
        name: "HDW (Henry's Digital Workshop)",
        url: site.url,
        founder: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: "Olanrewaju Basit",
        publisher: { "@id": `${site.url}/#person` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
