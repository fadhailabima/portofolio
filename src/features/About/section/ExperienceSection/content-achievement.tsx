export const ContentAchievement = () => {
  const datas = [
    {
      title: "Participant",
      event: "Kartika Cyber Hackathon 2026",
      organizer: "PUSSIBERAD TNI AD & CODEPOLITAN",
      date: "Nov 2026",
      description: (
        <>
          <li>Competed as a member of team &quot;Pasukan BIMA&quot;.</li>
          <li>Certificate No. CPCP-CM/2026/XI/0525.</li>
        </>
      ),
    },
    {
      title: "Participant",
      event: "2026 Sea x OpenAI Regional Codex Hackathon Indonesia",
      organizer: "Sea & OpenAI",
      date: "2026",
      description: (
        <>
          <li>
            Recognized for dedication, innovation, and valuable contribution
            during the hackathon, building with OpenAI Codex.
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
            <span className="text-base text-accent"> @ {data.event}</span>
          </h3>
          <p className="font-mono text-sm lg:text-base">{data.date}</p>
          <p className="pb-5 text-sm text-primary/70 lg:text-base">
            Organized by {data.organizer}
          </p>
          <ul className="flex list-inside list-disc flex-col gap-4 text-sm leading-relaxed lg:text-base">
            {data.description}
          </ul>
        </div>
      ))}
    </div>
  );
};
