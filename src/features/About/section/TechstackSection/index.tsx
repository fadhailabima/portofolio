import Image from "next/image";
import { stacks, tools } from "@/utils/datas";

const Grid = ({ items }: { items: Record<string, { name: string; src: any; level: string }> }) => (
  <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
    {Object.values(items).map(item => (
      <div key={item.name} className="flex items-center gap-3 bg-base_col p-4">
        <Image src={item.src} alt="" width={24} height={24} className="h-6 w-6 shrink-0" />
        <div className="min-w-0">
          <p className="truncate text-sm text-secondary">{item.name}</p>
          <p className="truncate text-xs text-primary/70">{item.level}</p>
        </div>
      </div>
    ))}
  </div>
);

const TechstackSection = () => {
  return (
    <section className="grid gap-10 md:grid-cols-[220px_1fr]">
      <div className="md:sticky md:top-24 md:self-start">
        <p className="eyebrow">Toolbox</p>
        <h2 className="section-title mt-3">Tech stack</h2>
      </div>
      <div className="space-y-10" data-aos="fade-up">
        <Grid items={stacks} />
        <div>
          <p className="mb-4 text-sm text-secondary">Everyday tools</p>
          <Grid items={tools} />
        </div>
      </div>
    </section>
  );
};

export default TechstackSection;
