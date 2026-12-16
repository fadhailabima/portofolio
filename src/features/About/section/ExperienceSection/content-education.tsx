export const ContentEducation = () => {
  const datas = [
    {
      title: "Bachelor of Computer Science",
      url: "https://if.fsm.undip.ac.id/id/",
      institution: "Diponegoro University",
      date: "Aug 2021 - Aug 2025",
      description: (
        <>
          <li>Graduated in Informatics with a GPA of 3.53/4.00.</li>
          <li>Participant of POINTS (Path of Informatics Research) 2021.</li>
          <li>
            Participant of GORE (Grand Opening Research), Faculty of Science and
            Mathematics 2021.
          </li>
          <li>
            Participant of LKMM-D (Latihan Keterampilan Manajemen Mahasiswa
            Dasar), Faculty of Science and Mathematics 2022.
          </li>
        </>
      ),
    },
    {
      title: "Cloud Computing Cohort",
      url: "https://grow.google/intl/id_id/bangkit/",
      institution:
        "Bangkit Academy led by Google, Tokopedia, Gojek, & Traveloka",
      date: "Sep 2024 - Dec 2024",
      description: (
        <>
          <li>
            Completed a 4-month intensive training program focused on cloud
            computing, with perfect attendance.
          </li>
          <li>Earned over 30 certificates during the program.</li>
          <li>
            Worked on real-world cloud computing applications and case studies.
          </li>
          <li>
            Learned about cloud security, scalability, and cost management
            through hands-on labs and workshops.
          </li>
        </>
      ),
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
              <a
                href={data.url}
                target="_blank"
                rel="noreferrer"
                className="text-underline"
              >
                {data.institution}
              </a>
            </span>
          </h3>
          <p className="pb-5 font-mono text-sm lg:text-base">{data.date}</p>
          <ul className="flex list-inside list-disc flex-col gap-4 text-sm leading-relaxed lg:text-base">
            {data.description}
          </ul>
        </div>
      ))}
    </div>
  );
};
