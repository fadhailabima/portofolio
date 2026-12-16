"use client";

import React, { FC, useState } from "react";
import { ContentEducation } from "./content-education";
import { ContentOrganization } from "./content-organization";
import { ContentWorkExperience } from "./content-work-experience";
import { ContentAchievement } from "./content-achievement";

const ExperienceSection: FC = () => {
  const [activeCategory, setActiveCategory] = useState("experience");

  let selectedContent;

  if (activeCategory === "education") {
    selectedContent = <ContentEducation />;
  } else if (activeCategory === "organizations") {
    selectedContent = <ContentOrganization />;
  } else if (activeCategory === "experience") {
    selectedContent = <ContentWorkExperience />;
  } else if (activeCategory === "achievements") {
    selectedContent = <ContentAchievement />;
  }

  const categories = [
    { name: "Work Experience", value: "experience" },
    { name: "Achievements", value: "achievements" },
    { name: "Education", value: "education" },
    { name: "Organizations", value: "organizations" },
  ];

  return (
    <section className="px-4 pt-16 pb-12 sm:px-6 sm:pt-20 sm:pb-12 md:pt-24 lg:px-8 lg:pt-[100px] lg:pb-[60px]">
      <div className="flex flex-col items-center justify-center gap-4 pb-16 sm:gap-5 sm:pb-20 md:pb-32">
        <div className="mb-4 flex w-full items-center justify-start gap-3 sm:mb-5 sm:gap-4 lg:w-[776px]">
          <h1
            className="text-lg font-semibold text-secondary sm:text-xl md:text-2xl"
            data-aos="fade-left"
            data-aos-duration="300"
            data-aos-once="true"
          >
            My Experience
          </h1>
          <div
            className="h-[1px] w-20 bg-primary sm:w-32 md:w-96"
            data-aos="zoom-in-left"
            data-aos-duration="600"
            data-aos-once="true"
          ></div>
        </div>
        <div
          className="flex flex-col items-center gap-4 sm:gap-5 md:flex-row md:items-start md:gap-8"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-once="true"
        >
          <div className="flex w-full flex-row overflow-x-scroll font-mono text-sm text-primary md:w-auto md:flex-col md:overflow-auto">
            {categories.map((category) => (
              <button
                className={`w-auto whitespace-nowrap px-3 py-2 text-start text-xs transition-all duration-300 hover:bg-accent/10 hover:text-accent sm:px-4 sm:py-3 md:px-5 md:text-base ${
                  activeCategory === category.value
                    ? "bg-accent/10 text-accent"
                    : ""
                }`}
                onClick={() => setActiveCategory(category.value)}
                key={category.value}
              >
                {category.name}
              </button>
            ))}
          </div>
          <div className="h-[400px] w-full overflow-auto sm:h-[450px] sm:w-[350px] md:h-[480px] md:w-[490.78px] lg:w-[600px]">
            {selectedContent}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
