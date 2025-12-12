import type { FC } from "react";
import { stacks } from "@/utils/datas";
import { CardAbout } from "@/components";

const TechstackSection: FC = () => {
  return (
    <section className="flex flex-col space-y-8 px-4 sm:space-y-10 sm:px-6 md:space-y-12 md:px-8 lg:px-12 xl:px-20">
      <div className="flex items-center gap-2">
        <div
          className="h-[1px] w-8 bg-primary sm:w-10 md:w-12"
          data-aos="zoom-in-right"
          data-aos-duration="300"
          data-aos-once="true"
        ></div>
        <h1
          className="text-lg font-semibold text-secondary sm:text-xl md:text-2xl"
          data-aos="fade-right"
          data-aos-duration="600"
          data-aos-once="true"
        >
          Tech stack
        </h1>
      </div>
      <div className="grid grid-cols-2 gap-3 pb-16 sm:gap-4 sm:pb-20 md:grid-cols-3 md:gap-6 md:pb-24 lg:pb-32 xl:grid-cols-4 xl:gap-8 2xl:gap-10">
        {Object.keys(stacks).map((stack, index) => (
          <div key={index} data-aos="zoom-in" data-aos-delay={`${index}00`} data-aos-duration="300" data-aos-once="true">
            <CardAbout images={stacks[stack].src} title={stacks[stack].name} informationLevel={stacks[stack].level} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechstackSection;
