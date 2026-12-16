import { profile } from "@/utils/profile";

const GetInTouchSection = () => {
  return (
    <section className="mt-28 rounded-2xl border border-line bg-base_col_darker px-6 py-14 text-center md:px-12">
      <h2 className="section-title">Have a project in mind?</h2>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed md:text-base">
        Whether it&apos;s a question, an opportunity, or just a hello, my inbox is open and I&apos;ll get back to you.
      </p>
      <a href={`mailto:${profile.email}`} className="btn-primary mt-8">
        Say hello
      </a>
    </section>
  );
};

export default GetInTouchSection;
