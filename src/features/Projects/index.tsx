import Image from "next/image";
import { ProjectGetInTouchSection } from "./section";

const projects = [
  {
    name: "Vendor Management System",
    desc: "Vendor management platform covering supplier registration, contract management, performance tracking, and procurement workflows.",
    image: "/images/vms.webp",
    stack: ["Express.js", "React", "PostgreSQL"],
    highlights: ["Admin dashboard", "Real-time tracking", "Reporting"]
  },
  {
    name: "Human Resource Information System",
    desc: "HRIS for employee data, attendance, payroll, and performance evaluation, with an analytics dashboard and reports.",
    image: "/images/hris.webp",
    stack: ["Express.js", "Next.js", "PostgreSQL", "Docker"],
    highlights: ["Employee management", "Payroll", "Analytics"]
  },
  {
    name: "KostKita",
    desc: "Mobile app for finding and managing boarding houses, with location-based search, price filters, facility comparison, and booking.",
    image: "/images/kostkita2.webp",
    stack: ["Flutter", "Express.js", "PostgreSQL"],
    highlights: ["Mobile app", "Location search", "Booking"]
  }
];

const Project = () => {
  return (
    <div className="page pt-32">
      <header className="max-w-2xl" data-aos="fade-up">
        <p className="eyebrow">Work</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-secondary md:text-5xl">Selected projects</h1>
        <p className="mt-6 text-base leading-relaxed md:text-lg">
          A few products I&apos;ve designed and built end to end, mostly backend-heavy web platforms and the interfaces on
          top of them.
        </p>
      </header>

      <div className="mt-16 space-y-6">
        {projects.map((project, i) => (
          <article
            key={project.name}
            className="group grid overflow-hidden rounded-xl border border-line transition-colors duration-200 hover:border-primary/30 md:grid-cols-2"
            data-aos="fade-up"
          >
            <div
              className={`relative aspect-[16/10] overflow-hidden bg-base_col_darker ${
                i % 2 === 1 ? "md:order-2" : ""
              }`}
            >
              <Image
                src={project.image}
                alt={project.name}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <p className="font-mono text-xs text-primary/70">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-secondary md:text-2xl">{project.name}</h2>
              <p className="mt-4 text-sm leading-relaxed md:text-base">{project.desc}</p>
              <p className="mt-5 text-sm text-primary/80">{project.highlights.join(" · ")}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map(s => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectGetInTouchSection />
    </div>
  );
};

export default Project;
