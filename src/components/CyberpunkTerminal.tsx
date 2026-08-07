import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Copy, Check, Sparkles, Play } from "lucide-react";

const COMMANDS = {
  bio: {
    cmd: "hariharan --whoami",
    output: [
      "> Name: Hariharan P",
      "> Role: Full Stack Software Developer",
      "> Location: Tiruppur, Tamil Nadu, India",
      "> Education: B.E in Computer Science & Engineering",
      "> Current Focus: AI-driven web apps, scalable microservices, and reactive UI architectures.",
    ],
  },
  stack: {
    cmd: "hariharan --stack",
    output: [
      "> Core Languages: TypeScript, JavaScript, Python, HTML5, CSS3",
      "> Frontend Frameworks: React, Next.js, Redux, Tailwind CSS, React Native",
      "> Backend Stack: Node.js, Express, NestJS, FastAPI, PostgreSQL, MongoDB, Redis",
      "> DevOps & Tools: Docker, Docker Compose, Git, Apache2, Nginx, AWS, GCP",
    ],
  },
  experience: {
    cmd: "hariharan --work",
    output: [
      "> Current Company: Prodoc AI (Oct 2025 - Present)",
      "> Previous Experience: 5C Network (Oct 2023 - Oct 2025)",
      "> Designation: Full Stack Software Developer",
      "> Key Impact: AI document intelligence, 35% API latency reduction, zero-rollback production record.",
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
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glossy-card rounded-3xl border border-cyan-500/30 overflow-hidden shadow-2xl text-left"
    >
      {/* Terminal Window Header Bar */}
      <div className="px-4 py-3 bg-[#0a101f] border-b border-cyan-500/20 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_8px_rgba(234,179,8,0.6)]" />
          <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
          <span className="ml-3 font-mono text-xs text-cyan-300/80 hidden sm:inline flex items-center space-x-1">
            <Terminal className="w-3.5 h-3.5 inline mr-1 text-cyan-400" />
            hariharan@cyberpunk-station:~
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopy}
            className="px-2.5 py-1 rounded-lg glossy-pill border border-cyan-500/30 text-[11px] font-mono text-cyan-300 hover:text-white flex items-center space-x-1 transition-all"
            title="Copy Output"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-green-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>

          <span className="text-[10px] font-mono text-cyan-400/70 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
            zsh
          </span>
        </div>
      </div>

      {/* Terminal Command Selector Pills */}
      <div className="p-3 bg-[#060a14]/60 border-b border-cyan-500/15 flex flex-wrap gap-2">
        {(Object.keys(COMMANDS) as CommandKey[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs transition-all duration-200 flex items-center space-x-1.5 ${
              activeTab === tab
                ? "bg-cyan-500/25 text-white border border-cyan-400/50 shadow-md shadow-cyan-500/20"
                : "glossy-pill text-gray-400 hover:text-cyan-300"
            }`}
          >
            <Play
              className={`w-3 h-3 ${activeTab === tab ? "text-cyan-300" : "text-gray-500"}`}
            />
            <span>{COMMANDS[tab].cmd.replace("hariharan --", "")}</span>
          </button>
        ))}
      </div>

      {/* Terminal Console Output Body */}
      <div className="p-6 bg-[#040711]/90 font-mono text-xs sm:text-sm space-y-3 min-h-[160px] overflow-x-auto text-gray-200">
        <div className="flex items-center space-x-2 text-cyan-400">
          <span className="text-green-400">user@cyber-pc</span>
          <span className="text-gray-500">:</span>
          <span className="text-blue-400">~</span>
          <span className="text-gray-300">$ {currentData.cmd}</span>
        </div>

        <div className="space-y-1.5 pl-2 border-l-2 border-cyan-500/30">
          {currentData.output.map((line, i) => (
            <p key={i} className="text-cyan-200/90 leading-relaxed font-mono">
              {line}
            </p>
          ))}
        </div>

        <div className="flex items-center space-x-2 pt-2 text-cyan-400/80">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-cyan-300" />
          <span className="text-xs text-gray-400">
            Ready for next command...
          </span>
          <span className="w-2 h-4 bg-cyan-400 animate-ping inline-block" />
        </div>
      </div>
    </motion.div>
  );
};

export default CyberpunkTerminal;
