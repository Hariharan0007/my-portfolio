import { motion } from "framer-motion";
import Section from "./Main";
import {
  Briefcase,
  Calendar,
  Building2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const ExperienceSection = () => {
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
        "AZURE",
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

  return (
    <Section
      title="Work Experience"
      id="experience"
      subtitle="My professional career journey and contributions in software engineering."
      decoration="left"
      disableScene
    >
      {/* Connected Neon Timeline Track */}
      <div className="relative border-l-2 border-cyan-500/30 pl-6 sm:pl-10 space-y-10 text-left ml-2 sm:ml-4">
        {/* Animated Glowing Laser Pulse along the timeline line */}
        <div className="absolute left-[-2px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400 via-sky-500 to-transparent shadow-[0_0_15px_rgba(0,255,255,0.8)]" />

        {experiences.map((exp, index) => (
          <motion.div
            key={exp.role}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="glossy-card rounded-3xl p-6 sm:p-10 border border-cyan-500/30 shadow-2xl relative group"
          >
            {/* Glowing Neon Timeline Node Dot */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-8 flex items-center justify-center">
              <span className="relative flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-5 w-5 bg-gradient-to-tr from-cyan-400 to-sky-300 border-2 border-[#070e1a] shadow-[0_0_15px_rgba(0,255,255,0.9)]" />
              </span>
            </div>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-cyan-500/20 mb-6 gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shadow-inner group-hover:scale-110 transition-transform">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                    {exp.role}
                  </h3>
                  <div className="flex items-center space-x-2 text-cyan-300 text-sm font-medium mt-1">
                    <Building2 className="w-4 h-4" />
                    <span>{exp.company}</span>
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glossy-pill text-xs font-mono text-cyan-300 border border-cyan-500/30 self-start sm:self-auto shadow-md">
                <Calendar className="w-3.5 h-3.5" />
                <span>{exp.period}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
              {exp.description}
            </p>

            {/* Key Achievements */}
            <div className="mb-8">
              <h4 className="text-sm font-mono text-cyan-300 uppercase tracking-wider mb-4 flex items-center space-x-2">
                <Sparkles className="w-4 h-4" />
                <span>Key Contributions & Achievements</span>
              </h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {exp.achievements.map((achievement, achIndex) => (
                  <div
                    key={achIndex}
                    className="p-3 rounded-xl glossy-pill border border-cyan-500/15 flex items-start space-x-3 text-xs text-gray-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span className="leading-snug">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="pt-4 border-t border-cyan-500/20">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider block mb-3">
                Technologies Used
              </span>
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3.5 py-1.5 rounded-full text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default ExperienceSection;
