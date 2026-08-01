import { motion, MotionValue } from "framer-motion";
import { HeroScene } from "../motions/Hero";
import TypingEffect from "../components/TypingEffect";
import SkillIcons from "../components/SkillIcons";
import ResumeModal from "../components/ResumeModal";
import { useState, useEffect } from "react";
import { Rocket, Mail, ChevronDown, Sparkles, Terminal, Code2, Cpu, FileText, ArrowRight } from "lucide-react";
import heroImage from "../assets/hero.png";

interface HeroSectionProps {
  opacity: MotionValue<number>;
  onNavigate?: (sectionId: string) => void;
}

const HeroSection = ({ opacity, onNavigate }: HeroSectionProps) => {
  const [showName, setShowName] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowName(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const featuredBadges = ["React", "Next.js", "TypeScript", "Node.js", "Python", "Docker"];

  return (
    <motion.section
      id="hero"
      className="min-h-screen flex items-center justify-center relative z-10 px-4 sm:px-8 pt-28 pb-16 overflow-hidden"
      style={{
        opacity,
        backgroundColor: "transparent",
      }}
    >
      {/* Resume Quick Peek Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Dynamic Background Glowing Orbs */}
      <div className="glow-orb-cyan w-[650px] h-[650px] -top-40 -left-40 opacity-35 blur-3xl pointer-events-none" />
      <div className="glow-orb-purple w-[550px] h-[550px] -bottom-30 -right-30 opacity-30 blur-3xl pointer-events-none" />

      {/* Background Floating Skill Icons */}
      <SkillIcons />

      {/* Main Asynchronous 2-Column Hero Container */}
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
        
        {/* Left Column: Headline, Bio & Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 text-left space-y-6"
        >
          {/* Live Status Badge */}
          <div className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full glossy-pill text-xs font-mono text-cyan-300 border border-cyan-500/30 shadow-xl shadow-cyan-500/10">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="tracking-wider uppercase font-semibold text-emerald-300">
              Open for Full-Stack & Software Roles
            </span>
          </div>

          {/* Headline Name */}
          <div className="min-h-[4rem] flex items-center">
            {showName && (
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none">
                <span className="text-white">Hello, I'm </span>
                <br className="hidden sm:block" />
                <span className="text-gradient-cyan drop-shadow-[0_10px_30px_rgba(0,191,255,0.45)]">
                  <TypingEffect
                    text="Hariharan P"
                    speed={90}
                    delay={0}
                    onComplete={() => setShowTitle(true)}
                  />
                </span>
              </h1>
            )}
          </div>

          {/* Subtitle Role Tag */}
          <div className="min-h-[2.5rem] flex items-center">
            {showTitle && (
              <div className="text-lg sm:text-2xl font-semibold text-cyan-200 tracking-wide font-mono flex items-center space-x-2">
                <Terminal className="w-5 h-5 text-cyan-400 inline" />
                <TypingEffect
                  text="Full Stack Developer & Software Engineer"
                  speed={50}
                  delay={0}
                  onComplete={() => setShowActions(true)}
                />
              </div>
            )}
          </div>

          {/* Hero Bio Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={showActions ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.6 }}
            className="text-gray-300 max-w-xl text-base sm:text-lg leading-relaxed font-light"
          >
            Engineering scalable web applications, modern cloud backends, and interactive digital products with precision, clean architecture, and modern UX standards.
          </motion.p>

          {/* Senior Engineering Impact Metrics Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={showActions ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-4 gap-2 sm:gap-4 p-4 rounded-2xl glossy-card border border-cyan-400/40 max-w-xl shadow-[0_0_25px_rgba(0,191,255,0.15)] bg-[#070d1a]/90 backdrop-blur-xl"
          >
            <div className="text-center">
              <span className="text-xl sm:text-3xl font-extrabold text-white text-gradient-cyan block">3+ Yrs</span>
              <span className="text-[10px] sm:text-xs font-mono text-cyan-300/90 uppercase font-semibold">Engineering</span>
            </div>
            <div className="text-center border-l border-cyan-500/25">
              <span className="text-xl sm:text-3xl font-extrabold text-white text-gradient-cyan block">20+</span>
              <span className="text-[10px] sm:text-xs font-mono text-cyan-300/90 uppercase font-semibold">Shipped Apps</span>
            </div>
            <div className="text-center border-l border-cyan-500/25">
              <span className="text-xl sm:text-3xl font-extrabold text-white text-gradient-cyan block">&lt;20ms</span>
              <span className="text-[10px] sm:text-xs font-mono text-cyan-300/90 uppercase font-semibold">API Latency</span>
            </div>
            <div className="text-center border-l border-cyan-500/25">
              <span className="text-xl sm:text-3xl font-extrabold text-emerald-400 block">99.9%</span>
              <span className="text-[10px] sm:text-xs font-mono text-emerald-300/90 uppercase font-semibold">App Uptime</span>
            </div>
          </motion.div>

          {/* Action Buttons & Quick Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={showActions ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2"
          >
            <button
              onClick={() => onNavigate && onNavigate("projects")}
              className="glossy-button px-7 py-3.5 rounded-2xl font-bold text-white flex items-center space-x-3 text-sm sm:text-base shadow-xl group"
            >
              <Rocket className="w-5 h-5 text-cyan-200 group-hover:translate-x-1 transition-transform" />
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 text-cyan-200 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setIsResumeOpen(true)}
              className="glossy-button-secondary px-6 py-3.5 rounded-2xl font-semibold text-cyan-300 hover:text-white flex items-center space-x-2 text-sm sm:text-base shadow-md border border-cyan-500/30"
            >
              <FileText className="w-5 h-5 text-cyan-400" />
              <span>Resume</span>
            </button>

            <button
              onClick={() => onNavigate && onNavigate("contact")}
              className="px-6 py-3.5 rounded-2xl font-semibold text-gray-300 hover:text-white flex items-center space-x-2 text-sm sm:text-base transition-colors"
            >
              <Mail className="w-5 h-5 text-cyan-400" />
              <span>Contact Me</span>
            </button>

            {/* Quick Social Icon Pills */}
            <div className="flex items-center space-x-2 pl-2 border-l border-cyan-500/30">
              <a
                href="https://github.com/hariharan0007"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-2xl glossy-pill border border-cyan-500/30 text-cyan-300 hover:text-white hover:border-cyan-400 hover:scale-110 transition-all shadow-md"
                title="GitHub Profile"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </a>

              <a
                href="https://linkedin.com/in/hariharanprogrammer"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-2xl glossy-pill border border-cyan-500/30 text-cyan-300 hover:text-white hover:border-cyan-400 hover:scale-110 transition-all shadow-md"
                title="LinkedIn Profile"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D Developer Console HUD Window */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-5 relative"
        >
          <div className="glossy-card rounded-3xl p-6 sm:p-8 border border-cyan-400/40 shadow-[0_0_40px_rgba(0,255,255,0.15)] relative overflow-hidden backdrop-blur-2xl group">
            
            {/* Top Terminal Header Bar */}
            <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4 mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs font-mono text-cyan-300/80 ml-2 font-semibold">dev-console.ts</span>
              </div>
              <div className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-400/40 text-[10px] font-mono text-cyan-300">
                <Cpu className="w-3 h-3 text-cyan-400 animate-pulse" />
                <span>SYS: ONLINE</span>
              </div>
            </div>

            {/* Embedded Developer Hero Image Frame inside HUD Console */}
            <div className="h-64 sm:h-76 w-full relative rounded-2xl overflow-hidden border border-cyan-400/40 bg-[#070c18]/80 shadow-[0_0_30px_rgba(0,255,255,0.2)] mb-6 group/img">
              {/* Sci-Fi Scanline Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent bg-[length:100%_4px] pointer-events-none z-10 opacity-70" />
              
              {/* Hero Image */}
              <img
                src={heroImage}
                alt="Hariharan Developer Profile"
                className="w-full h-full object-cover object-center group-hover/img:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Holographic Glowing Glass Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18]/80 via-transparent to-cyan-500/10 pointer-events-none" />
            </div>

            {/* Live Stack Badges */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-cyan-300/80">
                <span className="flex items-center space-x-1">
                  <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Primary Tech Stack</span>
                </span>
                <span className="text-cyan-400 font-bold">2026 Ecosystem</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {featuredBadges.map((badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1 rounded-xl glossy-pill border border-cyan-500/30 text-xs font-mono text-cyan-200 hover:border-cyan-400 hover:scale-105 transition-all cursor-default shadow-sm"
                  >
                    ⚡ {badge}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </motion.div>

      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center text-cyan-400/80 cursor-pointer z-30"
        onClick={() => onNavigate && onNavigate("about")}
      >
        <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-1">
          Scroll Down
        </span>
        <ChevronDown className="w-4 h-4 text-cyan-400" />
      </motion.div>
    </motion.section>
  );
};

export default HeroSection;

