import Section from "./Main";

const awards = [
  {
    title: "Best Project Innovation Award",
    organization: "Tech Conference 2023",
    date: "2023",
    category: "Innovation",
    description:
      "Awarded for developing an innovative web application using Three.js and React that revolutionized user interaction in e-commerce platforms.",
    impact: "Adopted by 3 major e-commerce platforms with a 45% boost in user engagement.",
    prize: "First Place Prize + Recognition Certificate",
  },
  {
    title: "Hackathon Winner (1st Place)",
    organization: "CodeFest 2022",
    date: "2022",
    category: "Real-Time Systems",
    description:
      "First place in a 48-hour national hackathon for creating a high-concurrency collaboration platform with low-latency WebRTC video.",
    impact: "Solution deployed by 2 tech startups serving 10,000+ active sessions.",
    prize: "Cash Trophy Prize + Fast-Track Job Offer",
  },
  {
    title: "Outstanding Academic Merit",
    organization: "Dr. N.G.P. Institute of Technology",
    date: "2021",
    category: "Excellence",
    description:
      "Recognized for top-tier academic performance and active leadership in developer workshops and open-source mentoring.",
    impact: "Mentored 15+ junior students and led 5+ community projects.",
    prize: "Honorary Medal & Merit Scholarship",
  },
  {
    title: "Best UI/UX Design Award",
    organization: "Design Challenge 2023",
    date: "2023",
    category: "UI & Aesthetics",
    description:
      "Awarded for crafting an intuitive, high-contrast, accessible digital interface for healthcare telemetry dashboards.",
    impact: "Improved visual accessibility compliance for users with disabilities by 60%.",
    prize: "Design License Grant + Trophy",
  },
  {
    title: "Top Open Source Contributor",
    organization: "GitHub Community",
    date: "2022-2023",
    category: "Community",
    description:
      "Recognized as a prolific contributor across open-source React, Node, and TypeScript library ecosystems.",
    impact: "Over 500+ merged commits and 50+ accepted pull requests.",
    prize: "GitHub Special Distinction & Swag",
  },
];

const AwardsSection = () => (
  <Section
    id="awards"
    title="Awards and recognition"
    subtitle="Honors, competitive hackathon wins, and community recognitions."
  >
    <div className="divide-y divide-white/10 border-y border-white/10">
      {awards.map((award) => (
        <article key={award.title} className="grid gap-3 py-8 lg:grid-cols-[1fr_2.4fr] lg:gap-12">
          <div>
            <h3 className="text-lg font-semibold">{award.title}</h3>
            <p className="mt-1 text-sm tabular-nums text-gray-400">
              {award.organization}
              {award.organization.includes(award.date) ? "" : `, ${award.date}`}
            </p>
          </div>
          <div className="max-w-[68ch] space-y-2 text-sm leading-relaxed">
            <p className="text-base text-gray-200">{award.description}</p>
            <p className="text-gray-400">{award.impact}</p>
            <p className="text-gray-400">{award.prize}</p>
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export default AwardsSection;
