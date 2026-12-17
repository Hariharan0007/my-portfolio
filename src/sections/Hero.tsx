import { motion } from "framer-motion";
import { ArrowDown, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import portrait from "../assets/portrait.webp";

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

const stats = [
  { value: "3+", label: "years in engineering" },
  { value: "20+", label: "apps shipped" },
  { value: "<20ms", label: "API latency" },
  { value: "99.9%", label: "app uptime" },
];

const ease = [0.16, 1, 0.3, 1] as const;

const HeroSection = ({ onNavigate }: HeroSectionProps) => (
  <section id="hero" className="relative px-5 pb-14 pt-28 sm:px-8 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pb-12">
    <div className="mx-auto w-full max-w-6xl">
      <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <motion.div initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease }}>
          <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[0.95]">Hariharan P</h1>
          <p className="mt-5 font-display text-xl font-semibold text-cyan-400 sm:text-2xl">
            Full Stack Developer and DevOps Engineer
          </p>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-gray-300">
            I own the partner and referral management product at Prodoc AI and run the Azure
            infrastructure behind it. Before that I spent two years at 5C Network, building real-time
            dashboards, APIs and React Native apps.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button onClick={() => onNavigate("experience")} className="btn btn-primary">
              See my work
              <ArrowDown className="h-4 w-4" />
            </button>
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <FileText className="h-4 w-4" />
              Resume
            </a>
            <a
              href="https://github.com/Hariharan0007"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="GitHub profile"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/hariharanprogrammer"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>

          <p className="mt-6 flex items-center gap-2.5 text-sm text-gray-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open for full-stack and software roles
          </p>
        </motion.div>

        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.1, ease }}
          className="w-full max-w-sm overflow-hidden rounded-2xl lg:ml-auto"
        >
          <img
            src={portrait}
            width={640}
            height={800}
            alt="Portrait of Hariharan P"
            className="h-auto w-full"
          />
        </motion.div>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-y-8 border-t border-white/10 pt-8 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-sm text-gray-400">{stat.label}</dt>
            <dd className="font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default HeroSection;
