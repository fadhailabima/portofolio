export const profile = {
  name: "Fadhail Athaillah Bima",
  shortName: "Fadhail Bima",
  role: "Software & System Engineer",
  location: "Jakarta, Indonesia",
  email: "bimadharmawan6@gmail.com",
  resume: "/resume.pdf",
  socials: {
    github: "https://github.com/fadhailabima",
    linkedin: "https://www.linkedin.com/in/fadhailbima",
    instagram: "https://www.instagram.com/bimadhrmwn/"
  }
};

export interface Experience {
  role: string;
  company: string;
  url?: string;
  period: string;
  location?: string;
  points: string[];
  stack: string[];
}

export const experiences: Experience[] = [
  {
    role: "System Engineer",
    company: "PT Wide Technologies Indonesia",
    url: "https://www.wide.co.id/",
    period: "Mar 2026 — Present",
    location: "Jakarta",
    points: [
      "Perform regular system health checks and monitoring to ensure application availability, performance, and stability.",
      "Manage application deployments across pre-production and production environments with minimal downtime.",
      "Administer and maintain application servers including WebLogic and JBoss.",
      "Manage containerized workloads on Kubernetes (OpenShift), including deployment, scaling, and troubleshooting."
    ],
    stack: ["OpenShift", "Kubernetes", "WebLogic", "JBoss"]
  },
  {
    role: "Support Engineer",
    company: "PT Integrasi Logistik Cipta Solusi",
    url: "https://ilcs.co.id/",
    period: "Oct 2025 — Feb 2026",
    location: "North Jakarta",
    points: [
      "Provided Level 2 technical support for mission-critical logistics and terminal operating systems.",
      "Worked with Software Engineers and DevOps teams to identify bugs, test fixes, and deploy updates to production.",
      "Integrated legacy CodeIgniter 3 APIs into the Adhara Platform, a B2B maritime digital ecosystem.",
      "Contributed features and bug fixes to the Adhara platform using Golang."
    ],
    stack: ["Golang", "CodeIgniter", "Oracle", "Docker"]
  },
  {
    role: "Software Engineer",
    company: "PT Teknalogi Transformasi Digital",
    period: "Jul 2025 — Oct 2025",
    points: [
      "Built and maintained TraKerja, a Laravel + MySQL app for job applications, analytics, CV generation, and AI-powered CV analysis.",
      "Designed RESTful APIs, business logic, and database schemas for scalable, maintainable workflows.",
      "Built KelolaAja, a company profile CMS with Express.js and PostgreSQL.",
      "Integrated Next.js frontends with backend APIs and containerized services with Docker."
    ],
    stack: ["Laravel", "MySQL", "Express.js", "PostgreSQL", "Next.js", "Docker"]
  },
  {
    role: "IT Developer Intern",
    company: "PT Widya Presisi Solusi",
    url: "https://widyapresisisolusi.com/",
    period: "Oct 2024 — Jun 2025",
    points: [
      "Migrated the HRIS application from Oracle APEX to Laravel, improving performance and maintainability.",
      "Designed mockups for the Performance Management System in Oracle APEX with the product team.",
      "Migrated the company profile site from native PHP to Laravel."
    ],
    stack: ["Laravel", "PostgreSQL", "Oracle APEX", "Node.js"]
  },
  {
    role: "Web Developer Intern",
    company: "The Digital Cellar",
    url: "https://thedigitalcellar.com/",
    period: "Mar 2024 — Jun 2024",
    points: [
      "Gathered and analyzed business requirements with stakeholders.",
      "Led frontend development of a super app using Next.js and consumed backend APIs."
    ],
    stack: ["Next.js", "TailwindCSS"]
  }
];

export const achievements = [
  {
    title: "Kartika Cyber Hackathon 2026",
    issuer: "PUSSIBERAD TNI AD & CODEPOLITAN",
    date: "Nov 2026",
    note: "Participant with team Pasukan BIMA · Certificate CPCP-CM/2026/XI/0525"
  },
  {
    title: "Sea x OpenAI Regional Codex Hackathon Indonesia",
    issuer: "Sea & OpenAI",
    date: "2026",
    note: "Participant, recognized for dedication, innovation, and contribution"
  }
];

export const education = [
  {
    title: "Bachelor of Computer Science",
    school: "Diponegoro University",
    url: "https://if.fsm.undip.ac.id/id/",
    period: "Aug 2021 — Aug 2025",
    note: "GPA 3.53 / 4.00 · POINTS 2021, GORE 2021, LKMM-D 2022"
  },
  {
    title: "Cloud Computing Cohort",
    school: "Bangkit Academy by Google, Tokopedia, Gojek & Traveloka",
    url: "https://grow.google/intl/id_id/bangkit/",
    period: "Sep 2024 — Dec 2024",
    note: "4-month intensive program, 30+ certificates, perfect attendance"
  }
];

export const organizations = [
  {
    title: "Chairman, Organizing Committee",
    org: "I-Console 2023",
    period: "May 2023 — Feb 2024",
    note: "Led a 75-person committee onboarding 190+ new Computer Science students."
  },
  {
    title: "Head of Seniora Division",
    org: "HMIF UNDIP",
    url: "https://www.instagram.com/hmif_undip/",
    period: "Feb 2023 — Dec 2023",
    note: "Led an 11-person team and contributed to the organization's strategic planning."
  }
];

export const focusAreas = [
  {
    title: "Backend Engineering",
    desc: "REST APIs, business logic, and database design built to stay maintainable as they grow.",
    tools: ["Laravel", "Express.js", "Golang", "PostgreSQL"]
  },
  {
    title: "Systems & Operations",
    desc: "Deployments, monitoring, and keeping production applications available and fast.",
    tools: ["OpenShift", "Kubernetes", "WebLogic", "JBoss"]
  },
  {
    title: "Web Applications",
    desc: "Fast, SEO-friendly interfaces wired cleanly to backend services.",
    tools: ["Next.js", "React", "TypeScript", "Docker"]
  }
];

export const caseStudies = [
  {
    title: "Production Platform Operations",
    org: "PT Wide Technologies Indonesia",
    year: "2026 — Now",
    summary: "Keeping enterprise applications available across pre-production and production.",
    context:
      "Enterprise workloads running on Java application servers and Kubernetes, where downtime directly affects the business.",
    contribution: [
      "Run routine health checks and monitoring for availability and performance",
      "Deploy releases across environments with minimal downtime",
      "Operate WebLogic, JBoss, and OpenShift workloads, from scaling to troubleshooting"
    ],
    stack: ["OpenShift", "Kubernetes", "WebLogic", "JBoss"]
  },
  {
    title: "Adhara Platform",
    org: "PT Integrasi Logistik Cipta Solusi",
    year: "2025 — 2026",
    summary: "A B2B maritime digital ecosystem connecting port and terminal operations.",
    context:
      "Mission-critical logistics and terminal operating systems that ports rely on every day, with legacy services still running on CodeIgniter 3.",
    contribution: [
      "Integrated legacy CodeIgniter 3 APIs into the Adhara Platform",
      "Shipped features and bug fixes in Golang alongside the core team",
      "Handled Level 2 support and production fixes with DevOps"
    ],
    stack: ["Golang", "CodeIgniter 3", "Oracle", "Docker"]
  },
  {
    title: "TraKerja",
    org: "PT Teknalogi Transformasi Digital",
    year: "2025",
    summary: "A job application tracker with analytics, CV generation, and AI-powered CV analysis.",
    context: "A full-stack product helping job seekers organize applications and improve their CVs.",
    contribution: [
      "Built and maintained the full-stack application",
      "Designed REST APIs, business logic, and the database schema",
      "Containerized the app with Docker for consistent environments"
    ],
    stack: ["Laravel", "MySQL", "Docker"]
  },
  {
    title: "KelolaAja",
    org: "PT Teknalogi Transformasi Digital",
    year: "2025",
    summary: "A headless CMS powering dynamic company profile websites.",
    context: "Companies needed to manage their site content without developer involvement.",
    contribution: [
      "Built the CMS backend with Express.js and PostgreSQL",
      "Structured content delivery through APIs",
      "Integrated a Next.js frontend for fast, SEO-friendly pages"
    ],
    stack: ["Express.js", "PostgreSQL", "Next.js", "Docker"]
  },
  {
    title: "HRIS Migration",
    org: "PT Widya Presisi Solusi",
    year: "2024 — 2025",
    summary: "Moving a human resources system from Oracle APEX to Laravel.",
    context: "An HRIS built on Oracle APEX was hard to scale and maintain as requirements grew.",
    contribution: [
      "Migrated the HRIS from Oracle APEX to Laravel",
      "Migrated the company profile site from native PHP to Laravel",
      "Designed Performance Management System mockups with the product team"
    ],
    stack: ["Laravel", "PostgreSQL", "Oracle APEX"]
  }
];

export interface LiveProject {
  name: string;
  role?: string;
  url?: string;
  domain?: string;
  category: string;
  desc: string;
}

export const liveProjects: LiveProject[] = [
  {
    name: "TraKerja",
    url: "https://trakerja.com",
    domain: "trakerja.com",
    role: "Full-stack & deployment",
    category: "Job platform",
    desc: "Search jobs from many Indonesian platforms and career sites in one place, then track applications and CVs all the way to hired."
  },
  {
    name: "Box Cetak",
    url: "https://boxcetak.com",
    domain: "boxcetak.com",
    role: "Full-stack & deployment",
    category: "Self-service printing",
    desc: "Upload documents from a phone or laptop, pay with QRIS, and pick up prints from the nearest Box Cetak machine."
  },
  {
    name: "Ticketing Anytime",
    url: "https://anytimefs.id",
    domain: "anytimefs.id",
    role: "Full-stack & deployment",
    category: "Operations",
    desc: "Ticketing system for managing gym facility maintenance requests."
  },
  {
    name: "PixelPlay",
    url: "https://pixelplay.teknalogi.id",
    domain: "pixelplay.teknalogi.id",
    role: "Full-stack & deployment",
    category: "Photo experience",
    desc: "Capture the moment and bring the story to life."
  },
  {
    name: "Teknalogi",
    url: "https://teknalogi.id",
    domain: "teknalogi.id",
    role: "Full-stack & deployment",
    category: "Company website",
    desc: "Company website of PT Teknalogi Transformasi Digital."
  },
  {
    name: "TeknaVault",
    role: "Full-stack & deployment",
    category: "Internal tool",
    desc: "Credential vault for the infrastructure team, with AES-256-GCM encryption and audited access to every secret."
  }
];
