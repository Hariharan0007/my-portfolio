import { useState, useEffect } from "react";
import { pageSections } from "../utils/sections";

interface FooterProps {
  onNavigate?: (sectionId: string) => void;
}

const Footer = ({ onNavigate }: FooterProps) => {
  const [time, setTime] = useState<string>("");
  const [terminalInput, setTerminalInput] = useState<string>("");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "Type 'help' to see the commands.",
  ]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      };
      setTime(now.toLocaleTimeString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    let response = "";
    if (cmd === "help") {
      response = "Commands: skills, projects, contact, status, clear";
    } else if (cmd === "skills") {
      response = "Stack: React, Next.js, TypeScript, Node.js, Python, Azure, Docker";
    } else if (cmd === "projects") {
      response = "Concepts: E-Commerce, Real-Time Collaboration, AI Analytics, this site";
      if (onNavigate) onNavigate("projects");
    } else if (cmd === "contact") {
      response = "Email: hariharanp@myyahoo.com";
      if (onNavigate) onNavigate("contact");
    } else if (cmd === "status") {
      response = "Status: Available for Full-Stack & Engineering Roles";
    } else if (cmd === "clear") {
      setTerminalLogs([]);
      setTerminalInput("");
      return;
    } else {
      response = `Command not recognized: '${cmd}'. Type 'help'`;
    }

    setTerminalLogs((prev) => [...prev.slice(-3), `$ ${cmd}`, response]);
    setTerminalInput("");
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/40 px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-2 lg:gap-20">
          <div>
            <p className="font-display text-xl font-bold text-white">Hariharan P</p>
            <p className="mt-2 text-sm text-gray-400">
              Tiruppur, India{time && `, where it is ${time}`}
            </p>
            <nav className="mt-8 grid max-w-sm grid-cols-2 gap-x-8 text-sm" aria-label="Footer">
              {pageSections.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate?.(link.id)}
                  className="py-2 text-left text-gray-300 transition-colors hover:text-white"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="panel self-start p-5 font-mono text-[13px] leading-relaxed">
            <div className="min-h-[7rem] space-y-1.5" aria-live="polite">
              {terminalLogs.map((log, idx) => (
                <p key={idx} className={log.startsWith("$") ? "text-white" : "text-gray-400"}>
                  {log}
                </p>
              ))}
            </div>
            <form
              onSubmit={handleCommandSubmit}
              className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3"
            >
              <span className="text-cyan-400">$</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="help"
                aria-label="Terminal command"
                autoCapitalize="none"
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded bg-transparent py-1 text-white caret-cyan-400 placeholder:text-gray-500"
              />
            </form>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-sm text-gray-400">
          © 2026 Hariharan P. Built with React, TypeScript and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
