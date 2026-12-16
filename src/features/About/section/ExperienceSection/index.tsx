import { achievements, education, experiences, organizations } from "@/utils/profile";

const Heading = ({ eyebrow, title }: { eyebrow: string; title: string }) => (
  <div className="md:sticky md:top-24 md:self-start">
    <p className="eyebrow">{eyebrow}</p>
    <h2 className="section-title mt-3">{title}</h2>
  </div>
);

const Org = ({ name, url }: { name: string; url?: string }) =>
  url ? (
    <a href={url} target="_blank" rel="noreferrer" className="link">
      {name}
    </a>
  ) : (
    <span className="text-secondary">{name}</span>
  );

const Row = ({ period, children }: { period: string; children: React.ReactNode }) => (
  <li className="grid gap-2 py-8 first:pt-0 md:grid-cols-[160px_1fr] md:gap-8" data-aos="fade-up">
    <p className="font-mono text-xs leading-6 text-primary/70">{period}</p>
    <div>{children}</div>
  </li>
);

const ExperienceSection = () => {
  return (
    <div className="space-y-28">
      <section className="grid gap-10 md:grid-cols-[220px_1fr]">
        <Heading eyebrow="Career" title="Experience" />
        <ul className="divide-y divide-line">
          {experiences.map(exp => (
            <Row key={exp.company} period={exp.period}>
              <h3 className="text-base font-medium text-secondary">
                {exp.role} · <Org name={exp.company} url={exp.url} />
              </h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed">
                {exp.points.map(point => (
                  <li key={point} className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-primary/50">
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {exp.stack.map(s => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </Row>
          ))}
        </ul>
      </section>

      <section className="grid gap-10 md:grid-cols-[220px_1fr]">
        <Heading eyebrow="Recognition" title="Achievements" />
        <ul className="divide-y divide-line">
          {achievements.map(item => (
            <Row key={item.title} period={item.date}>
              <h3 className="text-base font-medium text-secondary">{item.title}</h3>
              <p className="mt-1 text-sm">{item.issuer}</p>
              <p className="mt-3 text-sm text-primary/80">{item.note}</p>
            </Row>
          ))}
        </ul>
      </section>

      <section className="grid gap-10 md:grid-cols-[220px_1fr]">
        <Heading eyebrow="Learning" title="Education" />
        <ul className="divide-y divide-line">
          {education.map(item => (
            <Row key={item.title} period={item.period}>
              <h3 className="text-base font-medium text-secondary">{item.title}</h3>
              <p className="mt-1 text-sm">
                <Org name={item.school} url={item.url} />
              </p>
              <p className="mt-3 text-sm text-primary/80">{item.note}</p>
            </Row>
          ))}
        </ul>
      </section>

      <section className="grid gap-10 md:grid-cols-[220px_1fr]">
        <Heading eyebrow="Leadership" title="Organizations" />
        <ul className="divide-y divide-line">
          {organizations.map(item => (
            <Row key={item.title} period={item.period}>
              <h3 className="text-base font-medium text-secondary">
                {item.title} · <Org name={item.org} url={item.url} />
              </h3>
              <p className="mt-3 text-sm text-primary/80">{item.note}</p>
            </Row>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default ExperienceSection;
