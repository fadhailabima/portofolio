import { caseStudies, experiences, profile } from "@/utils/profile";
import { stacks } from "@/utils/datas";

const Work = () => {
  const stats = [
    { value: String(experiences.length), label: "Engineering roles since 2024" },
    { value: String(caseStudies.length), label: "Production systems built or operated" },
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
          A selection of production work, from building backend services to keeping enterprise platforms running. Each one
          taught me something about writing software that holds up after it ships.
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

      <div className="mt-24 space-y-24 md:space-y-32">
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
