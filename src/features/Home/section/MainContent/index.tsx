import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { achievements, experiences, focusAreas, profile } from "@/utils/profile";

const MainContent = () => {
  return (
    <div className="page space-y-28">
      {/* Focus */}
      <section>
        <p className="eyebrow">What I do</p>
        <h2 className="section-title mt-3">Focus areas</h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
          {focusAreas.map((area, i) => (
            <div key={area.title} className="bg-base_col p-6 md:p-8" data-aos="fade-up" data-aos-delay={i * 80}>
              <h3 className="text-base font-medium text-secondary">{area.title}</h3>
              <p className="mt-3 text-sm leading-relaxed">{area.desc}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {area.tools.map(tool => (
                  <span key={tool} className="chip">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience snapshot */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Experience</p>
            <h2 className="section-title mt-3">Where I&apos;ve worked</h2>
          </div>
          <Link
            href="/about"
            className="hidden items-center gap-1.5 text-sm text-primary transition-colors hover:text-secondary sm:inline-flex"
          >
            Full history <FiArrowRight size={14} />
          </Link>
        </div>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {experiences.slice(0, 3).map(exp => (
            <li
              key={exp.company}
              className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
              data-aos="fade-up"
            >
              <div>
                <p className="font-medium text-secondary">{exp.role}</p>
                <p className="text-sm">{exp.company}</p>
              </div>
              <p className="font-mono text-xs text-primary/70">{exp.period}</p>
            </li>
          ))}
        </ul>
        <Link href="/about" className="mt-6 inline-flex items-center gap-1.5 text-sm text-primary sm:hidden">
          Full history <FiArrowRight size={14} />
        </Link>
      </section>

      {/* Recognition */}
      <section>
        <p className="eyebrow">Recognition</p>
        <h2 className="section-title mt-3">Recent hackathons</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {achievements.map(item => (
            <div key={item.title} className="rounded-xl border border-line p-6" data-aos="fade-up">
              <p className="font-mono text-xs text-primary/70">{item.date}</p>
              <h3 className="mt-2 font-medium text-secondary">{item.title}</h3>
              <p className="mt-1 text-sm">{item.issuer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl border border-line bg-base_col_darker px-6 py-14 text-center md:px-12">
        <h2 className="section-title">Let&apos;s work together</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed md:text-base">
          Open to conversations about backend engineering, platform operations, and interesting collaborations.
        </p>
        <a href={`mailto:${profile.email}`} className="btn-primary mt-8">
          {profile.email}
        </a>
      </section>
    </div>
  );
};

export default MainContent;
