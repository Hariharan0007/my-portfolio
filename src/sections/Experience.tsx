import Section from "./Main";

const experiences = [
  {
    role: "Full Stack Software Developer",
    company: "Prodoc AI",
    period: "Oct 2025 - Present",
    description:
      "Architecting AI-driven document intelligence solutions and reactive web applications. Spearheading modern full-stack development, API optimizations, and high-concurrency cloud workflows.",
    achievements: [
      "Developing AI-powered document processing workflows & interactive real-time interfaces using React, Next.js, and TypeScript.",
      "Engineering high-performance backend microservices with Node.js, Express, and Python frameworks.",
      "Designing scalable database schema models & caching strategies with PostgreSQL, Redis, and MongoDB.",
      "Optimizing frontend rendering pipelines and sub-millisecond API response latency across core modules.",
      "Collaborating on cloud containerization, automated CI/CD deployments, and production reliability.",
    ],
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "Docker",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "AWS",
      "Azure",
    ],
  },
  {
    role: "FullStack Software Developer",
    company: "5C Network",
    period: "Oct 2023 - Oct 2025",
    description:
      "Built scalable web & mobile platforms, optimized core APIs, and modernized legacy architectures. Achieved 100% production uptime with zero rollback incidents.",
    achievements: [
      "Optimized and secured REST APIs with authentication and refactoring, improving system response times by 35% and reducing error rates by 40%.",
      "Built and deployed real-time dashboards (web + mobile) using React, Firestore, Docker, Apache2, and SSL/HTTPS with 100% production uptime.",
      "Developed React Native mobile apps with MoEngage push notifications, boosting user engagement by 25%.",
      "Migrated legacy codebases to modern frameworks, reducing technical debt and maintenance effort by 20%.",
      "Conducted Root Cause Analysis (RCA) for production incidents and collaborated with product managers to accelerate release cycles by 15%.",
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

/** Makes measured results stand out when someone is skimming. */
const withEmphasis = (text: string) =>
  text.split(/(\d+%)/).map((part, i) =>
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
    subtitle="Production work at two companies, from real-time dashboards to AI document tools."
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
            <ul className="mt-7 max-w-[72ch] space-y-4 leading-relaxed">
              {exp.achievements.map((achievement) => (
                <li key={achievement} className="relative pl-6">
                  <span className="absolute left-0 top-[0.7em] h-px w-3 bg-cyan-400" />
                  {withEmphasis(achievement)}
                </li>
              ))}
            </ul>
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
