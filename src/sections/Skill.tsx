import Section from "./Main";
import { skills, Skill } from "../utils/SkillsData";

const groups = [
  {
    name: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "React Native", "Tailwind CSS", "Framer Motion", "Three.js"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Nest.js", "Python", "REST API", "Express", "FastAPI", "Django", "Flask", "Java"],
  },
  { name: "Data", skills: ["PostgreSQL", "MongoDB", "Redis", "Firebase", "NocoDB"] },
  { name: "DevOps and tools", skills: ["DevOps", "Azure", "Docker", "Git"] },
];

const findSkill = (name: string) => skills.find((skill) => skill.name === name);

const SkillSection = () => (
  <Section
    id="skills"
    title="Skills"
    subtitle="Bright entries are my core stack, used in production or on this site. Dimmed ones I know, but use less often."
  >
    <div className="divide-y divide-white/10 border-y border-white/10">
      {groups.map((group) => (
        <div key={group.name} className="grid gap-5 py-8 lg:grid-cols-[1fr_2.4fr] lg:gap-12">
          <h3 className="text-xl font-semibold">{group.name}</h3>
          <ul className="flex flex-wrap gap-x-8 gap-y-5">
            {group.skills
              .map(findSkill)
              .filter((skill): skill is Skill => Boolean(skill))
              .map((skill) => (
                <li
                  key={skill.name}
                  className={`flex items-center gap-2.5 ${
                    skill.tier === "core" ? "font-medium text-white" : "text-gray-400"
                  }`}
                >
                  <span
                    className={`[&>svg]:h-5 [&>svg]:w-5 ${skill.tier === "core" ? "text-cyan-400" : ""}`}
                    aria-hidden="true"
                  >
                    {skill.icon}
                  </span>
                  {skill.name}
                  {skill.tier === "familiar" && <span className="sr-only">(familiar)</span>}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default SkillSection;
