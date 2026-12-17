import { useState } from "react";
import { Copy, Check } from "lucide-react";

const COMMANDS = {
  bio: {
    cmd: "hariharan --whoami",
    output: [
      "> Name: Hariharan P",
      "> Role: Full Stack Software Developer",
      "> Location: Tiruppur, Tamil Nadu, India",
      "> Education: B.E in Computer Science & Engineering",
      "> Current Focus: Partner and referral management product, Azure infrastructure, and code review.",
    ],
  },
  stack: {
    cmd: "hariharan --stack",
    output: [
      "> Core Languages: TypeScript, JavaScript, Python, HTML5, CSS3",
      "> Frontend Frameworks: React, Next.js, Redux, Tailwind CSS, React Native",
      "> Backend Stack: Node.js, Express, NestJS, FastAPI, PostgreSQL, MongoDB, Redis",
      "> DevOps & Tools: Docker, Docker Compose, Git, Apache2, Nginx, Azure, AWS, GCP",
    ],
  },
  experience: {
    cmd: "hariharan --work",
    output: [
      "> Current Company: Prodoc AI (Oct 2025 - Present)",
      "> Previous Experience: 5C Network (Oct 2023 - Oct 2025)",
      "> Designation: Full Stack Software Developer",
      "> Key Impact: Google Maps costs cut by nearly 90%, APIs made 35% faster, zero production rollbacks.",
    ],
  },
  contact: {
    cmd: "hariharan --contact",
    output: [
      "> Email: hariharanp@myyahoo.com",
      "> LinkedIn: linkedin.com/in/hariharanprogrammer",
      "> GitHub: github.com/Hariharan0007",
      "> Status: Open for remote roles & project collaborations worldwide.",
    ],
  },
};

type CommandKey = keyof typeof COMMANDS;

const CyberpunkTerminal = () => {
  const [activeTab, setActiveTab] = useState<CommandKey>("bio");
  const [copied, setCopied] = useState(false);

  const currentData = COMMANDS[activeTab];

  const handleCopy = () => {
    const textToCopy = `${currentData.cmd}\n${currentData.output.join("\n")}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="panel overflow-hidden text-left font-mono">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2">
        <div className="flex flex-wrap gap-1">
          {(Object.keys(COMMANDS) as CommandKey[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              aria-pressed={activeTab === tab}
              className={`rounded-md px-3 py-2 text-xs transition-colors ${
                activeTab === tab ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {COMMANDS[tab].cmd.replace("hariharan --", "")}
            </button>
          ))}
        </div>
        <button
          onClick={handleCopy}
          className="shrink-0 rounded-md p-2 text-gray-400 hover:text-white"
          aria-label={copied ? "Copied" : "Copy output"}
        >
          {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>

      <div className="min-h-[17rem] space-y-4 p-5 text-[13px] leading-relaxed sm:p-6">
        <p className="text-white">
          <span className="text-cyan-400">~ $</span> {currentData.cmd}
        </p>
        <div className="space-y-2 text-gray-300">
          {currentData.output.map((line) => (
            <p key={line}>{line.replace(/^> /, "")}</p>
          ))}
        </div>
        <p>
          <span className="text-cyan-400">~ $</span>{" "}
          <span className="inline-block h-4 w-2 translate-y-0.5 bg-cyan-400 motion-safe:animate-pulse" />
        </p>
      </div>
    </div>
  );
};

export default CyberpunkTerminal;
