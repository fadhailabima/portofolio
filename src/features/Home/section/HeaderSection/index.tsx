import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { experiences, profile } from "@/utils/profile";

const HeaderSection = () => {
  const current = experiences[0];

  return (
    <section className="page pt-36 pb-24 md:pt-48 md:pb-32">
      <div className="max-w-3xl" data-aos="fade-up">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {current.role} at {current.company}
        </div>

        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-secondary sm:text-5xl md:text-6xl">
          {profile.name}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary md:text-xl">
          {profile.role} based in {profile.location}. I build backend services and keep them reliable in production, from
          APIs and databases to deployments on Kubernetes.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link href="/projects" className="btn-primary">
            View projects <FiArrowRight size={16} />
          </Link>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">
            Resume <FiArrowUpRight size={16} />
          </a>
          <div className="ml-1 flex items-center gap-4 pl-2">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-primary transition-colors hover:text-secondary"
            >
              <FiGithub size={20} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-primary transition-colors hover:text-secondary"
            >
              <FiLinkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeaderSection;
