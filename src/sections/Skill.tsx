import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Section from "./Main";
import { skills, Skill } from "../utils/SkillsData";
import {
  Code2,
  Cpu,
  Database,
  Layout,
  Terminal,
  Dna,
  LayoutGrid,
  Sparkles,
} from "lucide-react";
import DnaHelixCanvas from "../components/DnaHelixCanvas";

const SkillSection = () => {
  const [viewMode, setViewMode] = useState<"dna" | "grid">("grid");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedSkill, setSelectedSkill] = useState<{
    skill: Skill;
    proficiency: number;
  } | null>({
    skill: skills[0],
    proficiency: 95,
  });

  const categories = [
    { name: "All", icon: Cpu },
    { name: "Frontend", icon: Layout },
    { name: "Backend", icon: Code2 },
    { name: "Database & Cloud", icon: Database },
    { name: "DevOps & Tools", icon: Terminal },
  ];

  const getCategory = (skillName: string): string => {
    const name = skillName.toLowerCase();
    if (
      [
        "react",
        "next.js",
        "typescript",
        "react native",
        "three.js",
        "framer motion",
        "tailwind css",
      ].includes(name)
    ) {
      return "Frontend";
    }
    if (
      [
        "node.js",
        "express",
        "nest.js",
        "python",
        "flask",
        "django",
        "fastapi",
        "java",
        "rest api",
      ].includes(name)
    ) {
      return "Backend";
    }
    if (
      ["mongodb", "redis", "firebase", "postgresql", "nocodb"].includes(name)
    ) {
      return "Database & Cloud";
    }
    return "DevOps & Tools";
  };

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => getCategory(s.name) === activeCategory);

  return (
    <Section
      title="Skills & Technologies"
      id="skills"
      subtitle="A interactive 3D DNA double-helix visualization & technical stack showcase."
      decoration="right"
      fullWidth
      disableScene
    >
      <div className="space-y-8">
        {/* Top Control Bar: Mode Toggle (DNA vs Grid) & Categories */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-5xl mx-auto px-4">
          {/* 3D DNA vs Grid Switcher */}
          {/* <div className="p-1 rounded-full glossy-card border border-cyan-500/30 flex items-center space-x-1 shadow-lg">
            <button
              onClick={() => setViewMode("dna")}
              className={`px-4 py-2 rounded-full text-xs font-bold flex items-center space-x-2 transition-all ${
                viewMode === "dna"
                  ? "glossy-button text-white shadow-lg shadow-cyan-500/20 scale-105"
                  : "text-gray-400 hover:text-cyan-300"
              }`}
            >
              <Dna className="w-4 h-4 text-cyan-300" />
              <span>3D DNA Helix</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`px-4 py-2 rounded-full text-xs font-bold flex items-center space-x-2 transition-all ${
                viewMode === "grid"
                  ? "glossy-button text-white shadow-lg shadow-cyan-500/20 scale-105"
                  : "text-gray-400 hover:text-cyan-300"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Glass Grid</span>
            </button>
          </div> /*}

          {/* Category Tabs (Active in Grid mode or for filtering) */}
          {viewMode === "grid" && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => {
                const IconComp = cat.icon;
                const isActive = activeCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => setActiveCategory(cat.name)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-all duration-300 ${
                      isActive
                        ? "glossy-button text-white shadow-lg shadow-cyan-500/20 scale-105"
                        : "glossy-pill text-gray-300 hover:text-cyan-300 border border-cyan-500/20"
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* View Mode 1: 3D DNA Helix Mode */}
        {viewMode === "dna" && (
          <div className="max-w-5xl mx-auto space-y-6">
            <DnaHelixCanvas
              onSelectSkill={(skill, proficiency) =>
                setSelectedSkill({ skill, proficiency })
              }
              selectedSkillName={
                selectedSkill ? selectedSkill.skill.name : null
              }
            />

            {/* Selected Skill HUD Inspector Card */}
            {selectedSkill && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="glossy-card rounded-3xl p-6 border border-cyan-500/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 text-left"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-4 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 shadow-inner">
                    {selectedSkill.skill.icon}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="text-2xl font-extrabold text-white">
                        {selectedSkill.skill.name}
                      </h4>
                      <span className="text-xs font-mono text-cyan-300 bg-cyan-500/20 border border-cyan-400/30 px-2.5 py-0.5 rounded-full">
                        {getCategory(selectedSkill.skill.name)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 font-mono flex items-center space-x-1">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400 inline" />
                      <span>
                        Evolutionary DNA Strand Strand Unit • Active Ecosystem
                        Tool
                      </span>
                    </p>
                  </div>
                </div>

                <div className="w-full md:w-64 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
                    <span>Proficiency Score</span>
                    <span className="font-extrabold text-white text-sm">
                      {selectedSkill.proficiency}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-cyan-500/20 overflow-hidden p-0.5 border border-cyan-500/30">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_10px_rgba(0,255,255,0.7)] transition-all duration-700"
                      style={{ width: `${selectedSkill.proficiency}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* View Mode 2: Glass Grid Mode */}
        {viewMode === "grid" && (
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 px-2"
          >
            {filteredSkills.map((skill: Skill, index: number) => {
              const proficiency = 88 + ((index * 3) % 10);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  key={skill.name}
                  className="rounded-2xl p-5 border border-cyan-500/30 bg-[#070c18] bg-gradient-to-b from-[#0c1629] via-[#080d19] to-[#04070f] flex flex-col items-center justify-between gap-3 text-center group cursor-pointer shadow-xl hover:shadow-[0_10px_30px_rgba(0,191,255,0.25)] hover:border-cyan-400/60 transition-all duration-300"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-400/30 group-hover:scale-110 group-hover:bg-cyan-500/25 transition-all text-cyan-300 shadow-inner">
                      {skill.icon}
                    </div>
                    <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-[10px] font-mono text-cyan-300 bg-cyan-500/15 px-2 py-0.5 rounded-full border border-cyan-500/20">
                      {getCategory(skill.name)}
                    </span>
                  </div>

                  <div className="w-full space-y-1 pt-2 border-t border-cyan-500/20">
                    <div className="flex items-center justify-between text-[10px] font-mono text-cyan-300">
                      <span>Proficiency</span>
                      <span className="font-bold text-white">{proficiency}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-cyan-500/20 overflow-hidden p-0.5 border border-cyan-500/30">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 shadow-[0_0_8px_rgba(0,255,255,0.6)] transition-all duration-700"
                        style={{ width: `${proficiency}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </Section>
  );
};

export default SkillSection;
