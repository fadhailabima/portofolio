import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { profile } from "@/utils/profile";

const HeaderSection = () => {
  return (
    <section className="grid items-start gap-12 md:grid-cols-[1fr_280px] md:gap-16">
      <div data-aos="fade-up">
        <p className="eyebrow">About</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-secondary md:text-5xl">
          Engineer focused on reliable backend systems.
        </h1>
        <div className="mt-8 space-y-5 text-base leading-relaxed md:text-lg">
          <p>
            I&apos;m {profile.name}, a Computer Science graduate from Diponegoro University now working as a System
            Engineer at PT Wide Technologies Indonesia. Day to day I keep production applications healthy: deployments,
            monitoring, application servers, and containerized workloads on OpenShift.
          </p>
          <p>
            Before that I spent most of my time on the other side of the stack, building REST APIs, CMS platforms, and
            internal tools with Laravel, Express.js, and Golang. Working on both sides has made me care about software that
            is simple to run, not only simple to write.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            Get in touch
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">
            Resume <FiArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[280px] md:mx-0" data-aos="fade-up" data-aos-delay="100">
        <div className="overflow-hidden rounded-xl border border-line">
          <Image
            src="/images/bima.webp"
            alt={profile.name}
            width={400}
            height={600}
            priority
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default HeaderSection;
