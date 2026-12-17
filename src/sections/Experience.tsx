import Section from "./Main";

// Keep in step with resume/resume.html. **Double asterisks** mark the result to highlight.
const experiences = [
  {
    role: "Full Stack Software Developer",
    company: "Prodoc AI",
    period: "Oct 2025 - Present",
    description:
      "I own the partner and referral management product end to end, run the Azure infrastructure as the team's only DevOps engineer, and review every pull request.",
    groups: [
      {
        title: "Product ownership",
        items: [
          "Delivered **100% of committed roadmap items** and about **185 features, enhancements and fixes** in seven months, covering design, development, releases and support.",
          "Moved partner, account and referral work into **WhatsApp**, so field agents can do their job with no app to install.",
          "Let the Implementation team **onboard clients without engineering changes** by building bulk uploads with failure reports, configurable forms and per-client controls.",
          "Built field visit planning, route deviation alerts, and leadership reports with AI-written summaries.",
        ],
      },
      {
        title: "Cost, reliability and infrastructure",
        items: [
          "**Cut Google Maps API costs by nearly 90%** by redesigning how route distances are calculated and stored. A tracking page went from about 140 Maps calls per load to zero.",
          "Run deployments for every service and act as first responder for incidents. Diagnosed a full-disk outage and **restored all services within 5 minutes**.",
          "Secured the platform with an identity-based VPN, automated Azure backups and signed URLs for private files.",
          "Set up Datadog and Microsoft Clarity so support can **trace one client's issue in minutes**, and tuned MongoDB indexes and queries on the busiest collections.",
        ],
      },
      {
        title: "Technical leadership",
        items: [
          "**Review all pull requests**, guide the team on coding standards and debugging, and introduced automated code checks.",
          "Support **customer go-lives** from setup to stabilization, and train the Operations team on each new feature.",
          "Initiated a demo mode that lets Sales show a realistic product without touching real customers.",
        ],
      },
    ],
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Node.js",
      "Express",
      "Python",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Azure",
    ],
  },
  {
    role: "Full Stack Software Developer",
    company: "5C Network",
    period: "Oct 2023 - Oct 2025",
    description:
      "I built web and mobile products, made the APIs behind them faster and safer, and kept them running in production.",
    groups: [
      {
        title: "Product and performance",
        items: [
          "Made APIs **35% faster with 40% fewer errors** by refactoring them and strengthening authentication.",
          "Built real-time web and mobile dashboards with React and Firestore that gave stakeholders live insights and **improved usability by 30%**.",
          "Improved the React Native apps' experience and speed, and **raised user engagement by 25%** with push notifications.",
          "Tuned backend workflows and database queries to **absorb 20% more user traffic** with no loss of performance.",
        ],
      },
      {
        title: "Reliability and collaboration",
        items: [
          "Hosted production dashboards with Docker, Apache2 and HTTPS at **100% uptime**, and fixed recurring incidents at the root cause with **zero production rollbacks**.",
          "Migrated legacy codebases to current frameworks, **cutting maintenance effort by 20%**.",
          "Turned business needs into technical plans with product managers, **speeding up releases by 15%**, and mentored peers.",
        ],
      },
    ],
    tech: [
      "React",
      "React Native",
      "Node.js",
      "NestJS",
      "TypeScript",
      "Firestore",
      "PostgreSQL",
      "Docker",
      "Apache2",
    ],
  },
];

const withEmphasis = (text: string) =>
  text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-white">
        {part}
      </strong>
    ) : (
      part
    ),
  );

const ExperienceSection = () => (
  <Section
    id="experience"
    title="Work experience"
    subtitle="Three years of production work, from building features to owning a product and its infrastructure."
  >
    <div className="divide-y divide-white/10">
      {experiences.map((exp) => (
        <article
          key={exp.company}
          className="grid gap-6 py-12 first:pt-0 last:pb-0 lg:grid-cols-[1fr_2.4fr] lg:gap-12"
        >
          <header className="self-start lg:sticky lg:top-24">
            <h3 className="text-2xl font-bold">{exp.company}</h3>
            <p className="mt-1.5 text-base text-cyan-400">{exp.role}</p>
            <p className="mt-1.5 text-sm tabular-nums text-gray-400">{exp.period}</p>
          </header>

          <div>
            <p className="max-w-[68ch] text-lg leading-relaxed text-gray-200">{exp.description}</p>
            {exp.groups.map((group) => (
              <div key={group.title} className="mt-9">
                <h4 className="font-display text-base font-semibold text-white">{group.title}</h4>
                <ul className="mt-4 max-w-[72ch] space-y-3.5 leading-relaxed">
                  {group.items.map((item) => (
                    <li key={item} className="relative pl-6">
                      <span className="absolute left-0 top-[0.7em] h-px w-3 bg-cyan-400" />
                      {withEmphasis(item)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies used">
              {exp.tech.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export default ExperienceSection;
