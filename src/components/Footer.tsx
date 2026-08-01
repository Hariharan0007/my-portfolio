import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowUp,
  Heart,
  Globe,
  Clock,
  ShieldCheck,
  Mail,
} from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

interface FooterProps {
  onNavigate?: (sectionId: string) => void;
}

const Footer = ({ onNavigate }: FooterProps) => {
  const [time, setTime] = useState<string>("");
  const [terminalInput, setTerminalInput] = useState<string>("");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "✓ System operational. Latency: 12ms",
    "Type 'help' for available CLI commands.",
  ]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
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
      response = "Stack: React, Next.js, TypeScript, Node.js, Python, AWS, Docker";
    } else if (cmd === "projects") {
      response = "Featured: E-Commerce Platform, 3D Cyberpunk Portfolio, Real-Time Workspace";
      if (onNavigate) onNavigate("projects");
    } else if (cmd === "contact") {
      response = "Email: hariharanp@myyahoo.com • India 🇮🇳";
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Education", id: "education" },
    { label: "Certificates", id: "certificates" },
    { label: "Awards", id: "awards" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer className="relative z-10 border-t border-cyan-500/25 bg-[#050811]/90 backdrop-blur-2xl text-left overflow-hidden">
      {/* Background Subtle Sheen */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
      <div className="glow-orb-cyan w-[400px] h-[400px] -bottom-40 -left-20 opacity-20" />

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pb-12 border-b border-cyan-500/20">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-inner">
                <Sparkles className="w-5 h-5 text-cyan-300" />
              </div>
              <span className="font-mono text-xl font-extrabold text-gradient-cyan tracking-wider uppercase">
                HARIHARAN P
              </span>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed font-light max-w-sm">
              Full Stack Engineer crafting reactive interfaces, resilient backends, and high-performance digital experiences.
            </p>

            {/* Social Icons Row */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://github.com/Hariharan0007"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl glossy-pill border border-cyan-500/30 flex items-center justify-center text-gray-300 hover:text-cyan-300 hover:border-cyan-400 transition-all group"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>

              <a
                href="https://linkedin.com/in/hariharanprogrammer"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl glossy-pill border border-cyan-500/30 flex items-center justify-center text-gray-300 hover:text-cyan-300 hover:border-cyan-400 transition-all group"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>

              <a
                href="mailto:hariharanp@myyahoo.com"
                className="w-10 h-10 rounded-xl glossy-pill border border-cyan-500/30 flex items-center justify-center text-gray-300 hover:text-cyan-300 hover:border-cyan-400 transition-all group"
                aria-label="Email Me"
              >
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="font-mono text-xs font-bold text-cyan-300 uppercase tracking-widest mb-4 flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Quick Navigation</span>
            </h4>

            <div className="grid grid-cols-2 gap-2 text-sm">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate && onNavigate(link.id)}
                  className="text-left text-gray-400 hover:text-cyan-300 transition-colors py-1 font-medium flex items-center space-x-1 group"
                >
                  <span className="text-cyan-500/50 group-hover:text-cyan-300 transition-colors">›</span>
                  <span>{link.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* System Status & Cyber Terminal CLI Card */}
          <div className="glossy-card rounded-2xl p-6 border border-cyan-500/30 space-y-4 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center space-x-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  <span>SYSTEM STATUS</span>
                </span>
                <span className="flex items-center space-x-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>ONLINE</span>
                </span>
              </div>

              {/* Cyber CLI Terminal Output Box */}
              <div className="p-3.5 rounded-xl bg-black/80 border border-cyan-500/30 font-mono text-xs space-y-1.5 text-cyan-300 shadow-inner">
                {terminalLogs.map((log, idx) => (
                  <p
                    key={idx}
                    className={
                      log.startsWith("$")
                        ? "text-gray-400 font-bold"
                        : log.startsWith("✓")
                        ? "text-emerald-400 font-bold"
                        : "text-cyan-200"
                    }
                  >
                    {log}
                  </p>
                ))}

                {/* Interactive CLI Prompt */}
                <form onSubmit={handleCommandSubmit} className="flex items-center space-x-1.5 pt-1 border-t border-cyan-500/20">
                  <span className="text-cyan-400 font-bold">$</span>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    placeholder="type 'help'..."
                    className="w-full bg-transparent text-cyan-300 placeholder-gray-500 focus:outline-none text-xs font-mono"
                  />
                </form>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-cyan-400/90 font-mono flex items-center justify-between">
              <span>Location: Tiruppur, TN, India 🇮🇳</span>
              <span className="flex items-center space-x-1 text-cyan-300 font-bold">
                <Clock className="w-3 h-3 text-cyan-400 inline" />
                <span>{time || "10:00:00 PM IST"}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back To Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-400">
          <div className="flex items-center space-x-1">
            <span>© 2026 Hariharan P. Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-cyan-400 inline mx-0.5 fill-cyan-400/30" />
            <span>React, Three.js & Tailwind</span>
          </div>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="glossy-card px-4 py-2 rounded-xl border border-cyan-500/30 text-cyan-300 hover:text-white flex items-center space-x-2 transition-all shadow-md"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4 text-cyan-400" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
