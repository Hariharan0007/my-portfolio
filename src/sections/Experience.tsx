import { motion } from "framer-motion";
import Section from "./Main";
import { Briefcase, Calendar, Building2, CheckCircle2, Sparkles } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      role: "Full Stack Developer",
      company: "5C Network",
      period: "2023 - Present",
      description:
        "Leading the development of innovative web applications and mentoring junior developers. Spearheaded the migration of legacy systems to modern React, NestJS, and Node.js microservice architecture.",
      achievements: [
        "Proficient in building responsive front-end interfaces with React.js, Next.js, and Vite.js.",
        "Experienced in developing high-performance back-end systems using Node.js, NestJS, and Express.",
        "Skilled in managing relational (PostgreSQL) and non-relational databases (MongoDB, Redis).",
        "Expertise in RESTful API development, integration, and performance tuning.",
        "Collaborative team player in Agile/Scrum environments ensuring quality software delivery.",
        "Improved application overall throughput & rendering performance by 40% through code optimization.",
      ],
      tech: [
        "React",
        "Node.js",
        "TypeScript",
        "AWS",
        "Docker",
        "MongoDB",
        "PostgreSQL",
        "Redis",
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
      <div className="space-y-8 text-left">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.role}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glossy-card rounded-3xl p-6 sm:p-10 border border-cyan-500/20 shadow-2xl relative"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-cyan-500/20 mb-6 gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shadow-inner">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white">
                    {exp.role}
                  </h3>
                  <div className="flex items-center space-x-2 text-cyan-300 text-sm font-medium mt-1">
                    <Building2 className="w-4 h-4" />
                    <span>{exp.company}</span>
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glossy-pill text-xs font-mono text-cyan-300 border border-cyan-500/30 self-start sm:self-auto">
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

