import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaGitAlt,
  FaDocker,
  FaDatabase,
} from "react-icons/fa";
import {
  SiTypescript,
  SiExpress,
  SiNestjs,
  SiFlask,
  SiDjango,
  SiFastapi,
  SiThreedotjs,
  SiFramer,
  SiTailwindcss,
  SiMongodb,
  SiRedis,
  SiFirebase,
  SiPostgresql,
} from "react-icons/si";
import { TbBrandNextjs, TbApi } from "react-icons/tb";
import { VscAzure, VscTerminalCmd } from "react-icons/vsc";

type IconProps = {
  size: number;
  color?: string;
};

export type SkillTier = "core" | "familiar";

export type Skill = {
  name: string;
  icon: React.ReactElement<IconProps>;
  color?: string;
  /**
   * "core": used in a real production role (see Experience) or to build this
   * portfolio itself. "familiar": known and used, but without that direct,
   * checkable evidence. Deliberately two tiers, not a percentage — the
   * precision of a number isn't backed by anything a visitor could verify.
   */
  tier: SkillTier;
};

export const skills: Skill[] = [
  { name: "React", icon: <FaReact size={32} />, color: "#61DAFB", tier: "core" },
  { name: "Next.js", icon: <TbBrandNextjs size={32} />, color: "#000000", tier: "core" },
  { name: "TypeScript", icon: <SiTypescript size={32} />, color: "#3178C6", tier: "core" },
  { name: "React Native", icon: <FaReact size={32} />, color: "#61DAFB", tier: "core" },
  { name: "Node.js", icon: <FaNodeJs size={32} />, color: "#339933", tier: "core" },
  { name: "Express", icon: <SiExpress size={32} />, color: "#000000", tier: "familiar" },
  { name: "Nest.js", icon: <SiNestjs size={32} />, color: "#E0234E", tier: "core" },
  { name: "Python", icon: <FaPython size={32} />, color: "#3776AB", tier: "core" },
  { name: "Flask", icon: <SiFlask size={32} />, color: "#000000", tier: "familiar" },
  { name: "Django", icon: <SiDjango size={32} />, color: "#092E20", tier: "familiar" },
  { name: "FastAPI", icon: <SiFastapi size={32} />, color: "#009688", tier: "familiar" },
  { name: "Java", icon: <FaJava size={32} />, color: "#f89820", tier: "familiar" },
  { name: "Three.js", icon: <SiThreedotjs size={32} />, color: "#000000", tier: "familiar" },
  { name: "Framer Motion", icon: <SiFramer size={32} />, color: "#0055FF", tier: "core" },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={32} />, color: "#06B6D4", tier: "core" },
  { name: "Git", icon: <FaGitAlt size={32} />, color: "#F05032", tier: "core" },
  { name: "DevOps", icon: <VscTerminalCmd size={32} />, tier: "core" },
  { name: "Azure", icon: <VscAzure size={32} />, color: "#0078D4", tier: "core" },
  { name: "Docker", icon: <FaDocker size={32} />, color: "#2496ED", tier: "core" },
  { name: "MongoDB", icon: <SiMongodb size={32} />, color: "#47A248", tier: "core" },
  { name: "Redis", icon: <SiRedis size={32} />, color: "#DC382D", tier: "core" },
  { name: "Firebase", icon: <SiFirebase size={32} />, color: "#FFCA28", tier: "core" },
  { name: "PostgreSQL", icon: <SiPostgresql size={32} />, color: "#4169E1", tier: "core" },
  { name: "NocoDB", icon: <FaDatabase size={32} />, tier: "familiar" },
  { name: "REST API", icon: <TbApi size={32} />, tier: "core" },
];
