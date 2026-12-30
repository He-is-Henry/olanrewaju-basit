export type Status = "live" | "dev" | "hackathon";

export const statusLabel: Record<Status, string> = {
  live: "● Live",
  dev: "◎ In development",
  hackathon: "◆ HEAL NEXUS HealthHack '26",
};

export type Project = {
  slug: string;
  name: string;
  status: Status;
  summary: string;
  features: string[];
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "domain-journals",
    name: "Domain Journals",
    status: "live",
    summary:
      "A full-scale academic publishing platform, live since 2025 and supporting 4 active journals. Authors submit manuscripts, editors review, admins publish, with an integrated exam system and Paystack-powered course sales.",
    features: [
      "Author and admin accounts with role-based access",
      "Manuscript submission, review and publishing workflow across 4 journals",
      "JWT authentication with token rotation and bcrypt",
      "Online exam system: 1,161+ exams completed by 1,496+ users",
      "Course sales via Paystack: ₦6.8M+ processed across 1,100+ users",
      "Bulk result generation, printing and automated email flows",
    ],
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudinary",
      "JWT",
      "Paystack",
    ],
    links: [
      { label: "Live site", href: "https://domainjournals.com" },
      {
        label: "Backend",
        href: "https://github.com/He-is-Henry/domain-journals-backend",
      },
      {
        label: "Frontend",
        href: "https://github.com/domain-journals-hosting/domain-journals",
      },
    ],
  },
  {
    slug: "dsdhj",
    name: "Delta State Dental Health Journal",
    status: "live",
    summary:
      "A single-journal academic submission platform built from scratch, structured across 4 publication volumes, with full authentication and editorial workflow.",
    features: [
      "Full manuscript submission and editorial workflow",
      "Secure user authentication",
      "Publishing and issue management tools",
      "PDF handling and file upload pipeline",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "JWT"],
    links: [
      { label: "Live site", href: "https://dsdhj.ng" },
      { label: "Backend", href: "https://github.com/He-is-Henry/dsdhj-api" },
      { label: "Frontend", href: "https://github.com/He-is-Henry/dsdhj" },
    ],
  },
  {
    slug: "edu-champs",
    name: "Edu-Champs LMS",
    status: "live",
    summary:
      "A learning platform for running training cohorts, built with a team. One system handles applications, live sessions, quizzes, project work, grading and certificates, and it keeps working as new cohorts come in.",
    features: [
      "Multi-cohort support: applications, student IDs and cohort codes",
      "Live sessions with timed join links and automatic attendance",
      "Quizzes, project submissions and a weighted grading system",
      "Certificates and a public showcase of student work",
      "Installable PWA with notifications users can control",
      "Login history and device management, with revocable sessions",
    ],
    stack: ["Next.js", "Express", "TypeScript", "Mongoose", "MongoDB", "JWT", "PWA"],
    links: [{ label: "Live site", href: "https://edu-champs.netlify.app" }],
  },
  {
    slug: "recalli",
    name: "Recalli",
    status: "live",
    summary:
      "A level-by-level memory game for dementia patients, built under HEAL Nexus, the organisation behind HealthHack, at global level. I led a team of 3 as lead developer.",
    features: [
      "Patients click through the tile game one level at a time",
      "Three chances per level: a wrong tile disappears, so the patient has to remember which one was wrong",
      "Clues that reveal the pattern, so players build it by clicking",
    ],
    stack: ["Next.js", "NestJS", "Mongoose", "MongoDB", "TypeScript"],
    links: [{ label: "Live site", href: "https://recalli.vercel.app" }],
  },
  {
    slug: "rehablens",
    name: "RehabLens",
    status: "hackathon",
    summary:
      "Camera-powered rehab, anywhere. A mobile app connecting hospitals, doctors and patients around a shared exercise library, with on-device pose tracking for real-time form feedback. Built with a team of 4 for HEAL HealthHack '26 (Rehab track).",
    features: [
      "On-device pose detection with rule-based rep and form checking",
      "Role-based auth for hospitals, doctors and patients (JWT, refresh rotation, 5-session cap)",
      "Doctor-assigned exercises with adherence and form-accuracy dashboards",
      "Write-only audit logging in a separate database",
      "Points, streaks and hospital-level leaderboards",
    ],
    stack: ["React Native", "Expo Router", "NestJS", "MongoDB", "JWT"],
    links: [
      {
        label: "Mobile",
        href: "https://github.com/He-is-Henry/rehablens-mobile",
      },
      { label: "API", href: "https://github.com/He-is-Henry/rehablens-api" },
      { label: "Web", href: "https://github.com/He-is-Henry/rehablens-web" },
    ],
  },
  {
    slug: "nexus",
    name: "Nexus",
    status: "dev",
    summary:
      "A real-time social messaging platform, being rebuilt with proper backend architecture, secure auth and Socket.IO for real-time communication.",
    features: [
      "User accounts and authentication",
      "Real-time messaging with Socket.IO",
      "Presence tracking and persistent chat",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT"],
    links: [], // add the repo link once it's public
  },
  {
    slug: "gp-simulator",
    name: "GP Simulator",
    status: "live",
    summary:
      "A frontend tool that calculates semester GPA from course units and grades, with multi-semester support, live calculation and local save/load.",
    features: [
      "Dynamic course entry with live GPA calculation",
      "Multi-semester tracking",
      "Save and load",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [
      {
        label: "Live site",
        href: "https://he-is-henry.github.io/gp-simulator/",
      },
      { label: "Repo", href: "https://github.com/He-is-Henry/gp-simulator" },
    ],
  },
];
