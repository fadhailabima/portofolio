import tailwindIcon from "@icons/tailwind.svg";
import nextjsIcon from "@icons/nextjs.svg";
import laravelIcon from "@icons/laravel.svg";
import mysqlIcon from "@icons/mysql.svg";
import postgresqlIcon from "@icons/postgresql.svg";
import oracleIcon from "@icons/oracle.svg";
import expressIcon from "@icons/express.svg";
import nodejsIcon from "@icons/nodejs.svg";
import codeigniterIcon from "@icons/codeigniter.svg";
import dockerIcon from "@icons/docker.svg";
import golangIcon from "@icons/golang.svg";
import Image from "next/image";

export const ContentWorkExperience = () => {
  const datas = [
    {
      title: "System Engineer",
      url: "https://www.wide.co.id/",
      company: "PT Wide Technologies Indonesia",
      date: "Mar 2026 - Present",
      description: (
        <>
          <li>
            Performed regular system health checks and monitoring to ensure
            application availability, performance, and stability.
          </li>
          <li>
            Managed application deployments across pre-production and production
            environments with minimal downtime.
          </li>
          <li>
            Administered and maintained application servers including WebLogic
            and JBoss.
          </li>
          <li>
            Managed containerized workloads using Kubernetes (OpenShift),
            including deployment, scaling, and troubleshooting.
          </li>
        </>
      ),
      techs: [
        {
          name: "Docker",
          icon: dockerIcon,
        },
        {
          name: "Oracle",
          icon: oracleIcon,
        },
      ],
    },
    {
      title: "Support Engineer",
      url: "https://ilcs.co.id/",
      company: "PT. Integrasi Logistik Cipta Solusi",
      date: "Oct 2025 - Feb 2026",
      description: (
        <>
          <li>
            Provided Level 2 technical support for mission-critical logistics
            and terminal operating systems, ensuring high availability and
            reliability.
          </li>
          <li>
            Collaborated closely with Software Engineers and DevOps teams to
            identify bugs, test fixes, and deploy updates to production.
          </li>
          <li>
            Collaborated with the development team to integrate legacy APIs
            (built on CodeIgniter 3) into the Adhara Platform, a B2B maritime
            digital ecosystem.
          </li>
          <li>
            Assisted production developers in the development of the Adhara
            platform, contributing to feature implementation and bug fixing
            using Golang.
          </li>
        </>
      ),
      techs: [
        {
          name: "Oracle",
          icon: oracleIcon,
        },
        {
          name: "CodeIgniter",
          icon: codeigniterIcon,
        },
        {
          name: "Docker",
          icon: dockerIcon,
        },
        {
          name: "Golang",
          icon: golangIcon,
        },
      ],
    },
    {
      title: "Software Engineer",
      company: "PT Teknalogi Transformasi Digital",
      date: "Jul 2025 - Oct 2025",
      description: (
        <>
          <li>
            Developed and maintained a fullstack web application (TraKerja)
            using Laravel and MySQL to manage job applications, analytics, CV
            generation, and AI-powered CV analysis features.
          </li>
          <li>
            Designed and implemented RESTful APIs, business logic, and database
            schemas to support scalable and maintainable application workflows.
          </li>
          <li>
            Built and maintained a company profile CMS (KelolaAja) using
            Express.js and PostgreSQL, enabling dynamic content management and
            structured data delivery.
          </li>
          <li>
            Integrated Next.js frontend with backend APIs to deliver responsive,
            SEO-friendly, and high-performance user interfaces.
          </li>
          <li>
            Containerized applications using Docker to standardize development
            and deployment environments and improve system reliability.
          </li>
        </>
      ),
      techs: [
        {
          name: "Laravel",
          icon: laravelIcon,
        },
        {
          name: "MySQL",
          icon: mysqlIcon,
        },
        {
          name: "ExpressJS",
          icon: expressIcon,
        },
        {
          name: "PostgreSQL",
          icon: postgresqlIcon,
        },
        {
          name: "NextJS",
          icon: nextjsIcon,
        },
        {
          name: "Docker",
          icon: dockerIcon,
        },
      ],
    },
    {
      title: "IT Developer Internship",
      url: "https://widyapresisisolusi.com/",
      company: "PT. Widya Presisi Solusi",
      date: "Oct 2024 - Jun 2025",
      description: (
        <>
          <li>
            Migrated the HRIS application from Oracle APEX to Laravel, improving
            system performance, scalability, and maintainability.
          </li>
          <li>
            Assisted in designing mockups for the Performance Management System
            (PMS) using Oracle APEX, collaborating with the product team to
            enhance user experience.
          </li>
          <li>
            Migrated the Company Profile application from native PHP to Laravel,
            resulting in better code structure, security, and integration
            capabilities.
          </li>
        </>
      ),
      techs: [
        {
          name: "PostgreSQL",
          icon: postgresqlIcon,
        },
        {
          name: "Laravel",
          icon: laravelIcon,
        },
        {
          name: "Oracle",
          icon: oracleIcon,
        },
        {
          name: "Node.js",
          icon: nodejsIcon,
        },
      ],
    },
    {
      title: "Web Developer Internship",
      url: "https://thedigitalcellar.com/",
      company: "The Digital Cellar",
      date: "Mar 2024 - Jun 2024",
      description: (
        <>
          <li>
            Collaborated effectively with stakeholders to gather and analyze
            business requirements, ensuring a comprehensive understanding of the
            app's functionalities and workflow.
          </li>
          <li>
            Spearheaded the development of a super app utilizing Next.js for
            frontend architecture.
          </li>
          <li>
            Coordinated closely with backend developers to facilitate API
            consumption and data fetching processes.
          </li>
          <li>
            Contributing to testing procedures and refining functionalities.
          </li>
        </>
      ),
      techs: [
        {
          name: "NextJS",
          icon: nextjsIcon,
        },
        {
          name: "TailwindCSS",
          icon: tailwindIcon,
        },
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-8 text-primary">
      {datas.map((data, index) => (
        <div key={index}>
          <h3 className="text-lg font-medium leading-loose text-secondary md:text-xl">
            {data.title}
            <span className="text-base text-accent">
              {" "}
              @
              {data.url ? (
                <a
                  href={data.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-underline"
                >
                  {data.company}
                </a>
              ) : (
                data.company
              )}
            </span>
          </h3>
          <p className="pb-5 font-mono text-sm lg:text-base">{data.date}</p>
          <ul className="flex list-inside list-disc flex-col gap-4 text-sm leading-relaxed lg:text-base">
            {data.description}
          </ul>
          <div className="mt-2">
            <h4 className="mb-1 font-medium">Technologies used</h4>
            <div className="flex flex-wrap gap-2">
              {data.techs.map((tech, index) => (
                <div
                  key={index}
                  className="rounded-md bg-accent/10 p-1"
                  title={tech.name}
                >
                  <Image
                    src={tech.icon}
                    alt={tech.name}
                    width={28}
                    height={28}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
