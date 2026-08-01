import { motion } from "framer-motion";
import Section from "./Main";
import { GraduationCap, Building2, Calendar, Award, BookOpen, CheckCircle2 } from "lucide-react";

const EducationSection = () => {
  const educationList = [
    {
      degree: "Bachelor of Engineering (B.E.)",
      institution: "Dr. N.G.P. Institute of Technology",
      period: "2020 - 2024",
      details: "Computer Science and Engineering",
      gpa: "CGPA: 8.5 / 10",
      achievements: [
        "Graduated with First Class Honors",
        "Organized technical workshops and events",
        "Active hackathon contestant",
        "Pet Project: Seminar Hall Booking System",
        "Capstone Project: ML-based Crop Recommendation Engine",
      ],
      relevantCourses: [
        "Data Structures & Algorithms",
        "Database Systems",
        "Software Engineering",
        "Computer Networks",
        "Web Technologies",
        "Machine Learning",
      ],
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Sri Kumaran Matric Higher Secondary School",
      period: "2018 - 2020",
      details: "Science & Computer Science Stream",
      gpa: "Score: 88%",
      achievements: [
        "Scored 88% in HSC Board Examinations",
        "State-level Science Exhibition distinction",
        "Class Representative for Computer Science",
      ],
      relevantCourses: [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Computer Science",
      ],
    },
  ];

  return (
    <Section
      title="Education"
      id="education"
      subtitle="Academic background and foundational engineering coursework."
      decoration="left"
      disableScene
    >
      {/* Connected Neon Timeline Track */}
      <div className="relative border-l-2 border-cyan-500/30 pl-6 sm:pl-10 space-y-10 text-left ml-2 sm:ml-4">
        {/* Animated Glowing Laser Pulse along the timeline line */}
        <div className="absolute left-[-2px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400 via-sky-500 to-transparent shadow-[0_0_15px_rgba(0,255,255,0.8)]" />

        {educationList.map((edu, index) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="glossy-card rounded-3xl p-6 sm:p-8 border border-cyan-500/30 shadow-2xl relative group"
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
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center space-x-2 text-cyan-300 text-sm font-medium mt-1">
                    <Building2 className="w-4 h-4" />
                    <span>{edu.institution}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{edu.details}</p>
                </div>
              </div>

              <div className="flex flex-col sm:items-end space-y-2">
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glossy-pill text-xs font-mono text-cyan-300 border border-cyan-500/30">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{edu.period}</span>
                </div>
                <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-cyan-400 font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  <span>{edu.gpa}</span>
                </div>
              </div>
            </div>

            {/* Achievements & Coursework Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-mono text-cyan-300 uppercase tracking-wider mb-3 flex items-center space-x-2">
                  <Award className="w-4 h-4 text-cyan-400" />
                  <span>Highlights & Achievements</span>
                </h4>
                <div className="space-y-2">
                  {edu.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start space-x-2.5 text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono text-cyan-300 uppercase tracking-wider mb-3 flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <span>Core Coursework</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {edu.relevantCourses.map((course, cIdx) => (
                    <span
                      key={cIdx}
                      className="px-3 py-1 rounded-full text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/30"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default EducationSection;

