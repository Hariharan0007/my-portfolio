import { motion } from "framer-motion";
import { useState } from "react";
import Section from "./Main";
import { skills, Skill } from "../utils/SkillsData";
import { Code2, Cpu, Database, Layout, Terminal } from "lucide-react";

const SkillSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    { name: "All", icon: Cpu },
    { name: "Frontend", icon: Layout },
    { name: "Backend", icon: Code2 },
    { name: "Database & Cloud", icon: Database },
    { name: "DevOps & Tools", icon: Terminal },
  ];

  const getCategory = (skillName: string): string => {
    const name = skillName.toLowerCase();
    if (["react", "next.js", "typescript", "react native", "three.js", "framer motion", "tailwind css"].includes(name)) {
      return "Frontend";
    }
    if (["node.js", "express", "nest.js", "python", "flask", "django", "fastapi", "java", "rest api"].includes(name)) {
      return "Backend";
    }
    if (["mongodb", "redis", "firebase", "postgresql", "nocodb"].includes(name)) {
      return "Database & Cloud";
    }
    return "DevOps & Tools";
  };

  const filteredSkills = activeCategory === "All"
    ? skills
    : skills.filter((s) => getCategory(s.name) === activeCategory);

  return (
    <Section
      title="Skills & Technologies"
      id="skills"
      subtitle="A comprehensive overview of tools, frameworks, and programming languages I work with."
      decoration="right"
      fullWidth
      disableScene
    >
      <div className="space-y-10">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold flex items-center space-x-2 transition-all duration-300 ${
                  isActive
                    ? "glossy-button text-white shadow-lg shadow-cyan-500/20 scale-105"
                    : "glossy-pill text-gray-300 hover:text-cyan-300 border border-cyan-500/20"
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 px-2"
        >
          {filteredSkills.map((skill: Skill, index: number) => {
            // Assign a proficiency score based on index for a realistic visual breakdown
            const proficiency = 85 + ((index * 3) % 13);
            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                key={skill.name}
                className="glossy-card glossy-card-hover rounded-2xl p-5 border border-cyan-500/20 flex flex-col items-center justify-between gap-3 text-center group cursor-pointer"
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/20 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all">
                    {skill.icon}
                  </div>
                  <span className="text-sm font-semibold text-gray-200 group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-[10px] font-mono text-cyan-400/70 bg-cyan-500/10 px-2 py-0.5 rounded-full">
                    {getCategory(skill.name)}
                  </span>
                </div>

                {/* Glowing Proficiency Level Bar */}
                <div className="w-full space-y-1 pt-2 border-t border-cyan-500/15">
                  <div className="flex items-center justify-between text-[10px] font-mono text-cyan-300/80">
                    <span>Proficiency</span>
                    <span className="font-bold">{proficiency}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-cyan-500/20 overflow-hidden p-0.5 border border-cyan-500/30">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_8px_rgba(0,255,255,0.6)] transition-all duration-700"
                      style={{ width: `${proficiency}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
};

export default SkillSection;

