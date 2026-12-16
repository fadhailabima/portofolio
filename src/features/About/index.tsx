import type { FC } from "react";
import { AboutExperienceSection, AboutHeaderSection, AboutTechstackSection } from "./section";

const About: FC = () => {
  return (
    <div className="page space-y-28 pt-32">
      <AboutHeaderSection />
      <AboutExperienceSection />
      <AboutTechstackSection />
    </div>
  );
};

export default About;
