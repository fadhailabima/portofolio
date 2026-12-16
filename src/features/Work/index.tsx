import { FiArrowUpRight, FiLock } from "react-icons/fi";
import { caseStudies, experiences, liveProjects, profile } from "@/utils/profile";
import { stacks } from "@/utils/datas";

const Work = () => {
  const stats = [
    { value: String(experiences.length), label: "Engineering roles since 2024" },
    { value: String(liveProjects.length), label: "Products live in production" },
    { value: `${Object.keys(stacks).length}+`, label: "Technologies worked with" }
  ];

  return (
    <div className="page pt-32">
      <header className="max-w-3xl" data-aos="fade-up">
        <p className="eyebrow">Work</p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-secondary md:text-5xl">
          Real systems, used by real businesses.
        </h1>
        <p className="mt-6 text-base leading-relaxed md:text-lg">
          Products I built full-stack and took all the way to production, plus the enterprise platforms I keep running.
          Each one taught me something about writing software that holds up after it ships.
        </p>
      </header>

      <dl className="mt-14 grid gap-4 sm:grid-cols-3" data-aos="fade-up">
        {stats.map(stat => (
          <div key={stat.label} className="rounded-xl border border-line p-6">
            <dt className="text-sm">{stat.label}</dt>
            <dd className="mt-2 text-3xl font-semibold tracking-tight text-secondary">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Shipped</p>
            <h2 className="section-title mt-3">Live in production</h2>
          </div>
          <p className="hidden items-center gap-2 text-sm sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Serving real users today
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {liveProjects.map(project => {
            const body = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-primary/70">{project.category}</p>
                    <h3 className="mt-1.5 text-lg font-medium text-secondary">{project.name}</h3>
                  </div>
                  {project.url ? (
                    <FiArrowUpRight
                      size={18}
                      className="mt-1 shrink-0 text-primary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  ) : (
                    <FiLock size={16} className="mt-1 shrink-0 text-primary/60" aria-label="Internal" />
                  )}
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed">{project.desc}</p>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4 text-xs">
                  <span className="font-mono text-primary/70">{project.domain ?? "Internal, not public"}</span>
                  {project.role && <span className="text-secondary/80">{project.role}</span>}
                </div>
              </>
            );
            const cls =
              "group flex flex-col rounded-xl border border-line p-6 transition-colors duration-200 hover:border-primary/30";
            return project.url ? (
              <a key={project.name} href={project.url} target="_blank" rel="noreferrer" className={cls} data-aos="fade-up">
                {body}
              </a>
            ) : (
              <div key={project.name} className={cls} data-aos="fade-up">
                {body}
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-24">
        <p className="eyebrow">Case studies</p>
        <h2 className="section-title mt-3">How I&apos;ve worked</h2>
      </div>

      <div className="mt-16 space-y-24 md:space-y-32">
        {caseStudies.map((item, i) => (
          <article key={item.title} className="grid gap-8 md:grid-cols-[120px_1fr] md:gap-12" data-aos="fade-up">
            <p className="font-mono text-5xl font-medium leading-none text-line md:text-6xl">
              {String(i + 1).padStart(2, "0")}
            </p>

            <div>
              <p className="text-sm">
                {item.org} <span className="text-primary/50">·</span> <span className="font-mono text-xs">{item.year}</span>
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-secondary md:text-4xl">{item.title}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-secondary/80">{item.summary}</p>

              <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-3 lg:gap-10">
                <div>
                  <h3 className="eyebrow">Context</h3>
                  <p className="mt-3 text-sm leading-relaxed">{item.context}</p>
                </div>
                <div>
                  <h3 className="eyebrow">What I did</h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed">
                    {item.contribution.map(c => (
                      <li
                        key={c}
                        className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-accent/70"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="eyebrow">Stack</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.stack.map(s => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-32 rounded-2xl border border-line bg-base_col_darker px-6 py-14 text-center md:px-12">
        <h2 className="section-title">Building something that needs to stay up?</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed md:text-base">
          I&apos;m happy to talk about backend engineering, platform operations, or a role where I can help.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            Say hello
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">
            Download resume
          </a>
        </div>
      </section>
    </div>
  );
};

export default Work;
