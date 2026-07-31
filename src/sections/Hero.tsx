import { motion, MotionValue } from "framer-motion";
import { HeroScene } from "../motions/Hero";
import TypingEffect from "../components/TypingEffect";
import SkillIcons from "../components/SkillIcons";
import Navigation from "../components/Navigation";
import { useState, useEffect } from "react";
import { Rocket, Mail, ChevronDown, Sparkles } from "lucide-react";

interface HeroSectionProps {
  opacity: MotionValue<number>;
  onNavigate?: (sectionId: string) => void;
}

const HeroSection = ({ opacity, onNavigate }: HeroSectionProps) => {
  const [showName, setShowName] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [showActions, setShowActions] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowName(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.section
      id="hero"
      className="min-h-screen flex items-center justify-center relative z-10 px-4 pt-28 pb-16 overflow-hidden"
      style={{
        opacity,
        backgroundColor: "transparent",
      }}
    >
      {/* Background Orbs */}
      <div className="glow-orb-cyan w-[600px] h-[600px] -top-30 -left-30 opacity-40" />
      <div className="glow-orb-purple w-[500px] h-[500px] -bottom-20 -right-20 opacity-30" />

      {/* 3D Scene */}
      <div className="absolute inset-0 z-0 opacity-25 pointer-events-none">
        <HeroScene />
      </div>

      {/* Floating Skill Icons */}
      <SkillIcons />

      {/* Glossy Hero Card Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glossy-card rounded-3xl p-8 sm:p-12 md:p-16 max-w-3xl w-full text-center relative z-30 shadow-2xl border border-cyan-500/30"
      >
        {/* Availability Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glossy-pill text-xs font-mono text-cyan-300 mb-6 shadow-lg shadow-cyan-500/10">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 absolute" />
          <span className="tracking-wider uppercase font-semibold">
            Available for New Projects & Roles
          </span>
        </div>

        {/* Name Typing Animation */}
        <div className="mb-4 min-h-[4rem] flex items-center justify-center">
          {showName && (
            <div className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight">
              <span className="text-gradient-cyan drop-shadow-[0_10px_25px_rgba(0,191,255,0.4)]">
                <TypingEffect
                  text="Hariharan P"
                  speed={100}
                  delay={0}
                  onComplete={() => setShowTitle(true)}
                />
              </span>
            </div>
          )}
        </div>

        {/* Title Subtext */}
        <div className="mb-8 min-h-[2.5rem] flex items-center justify-center">
          {showTitle && (
            <p className="text-xl sm:text-2xl font-medium text-cyan-200 tracking-wide font-mono">
              <TypingEffect
                text="Full Stack Developer & Software Engineer"
                speed={60}
                delay={0}
                onComplete={() => setShowActions(true)}
              />
            </p>
          )}
        </div>

        {/* Hero Bio Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={showActions ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.6 }}
          className="text-gray-300 max-w-xl mx-auto text-base sm:text-lg mb-8 leading-relaxed font-light"
        >
          Crafting high-performance web applications, scalable backend systems, and interactive 3D digital experiences with modern web technologies.
        </motion.p>

        {/* Hero Metric Stat Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={showActions ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl glossy-card border border-cyan-500/25 mb-8 shadow-inner"
        >
          <div className="p-2 text-center">
            <span className="text-2xl sm:text-3xl font-extrabold text-white text-gradient-cyan block">3+</span>
            <span className="text-[11px] font-mono text-cyan-300/80 uppercase">Years Exp</span>
          </div>
          <div className="p-2 text-center border-l border-cyan-500/20">
            <span className="text-2xl sm:text-3xl font-extrabold text-white text-gradient-cyan block">20+</span>
            <span className="text-[11px] font-mono text-cyan-300/80 uppercase">Projects</span>
          </div>
          <div className="p-2 text-center sm:border-l border-cyan-500/20">
            <span className="text-2xl sm:text-3xl font-extrabold text-white text-gradient-cyan block">15+</span>
            <span className="text-[11px] font-mono text-cyan-300/80 uppercase">Tech Stack</span>
          </div>
          <div className="p-2 text-center border-l border-cyan-500/20">
            <span className="text-2xl sm:text-3xl font-extrabold text-white text-gradient-cyan block">100%</span>
            <span className="text-[11px] font-mono text-cyan-300/80 uppercase">Commitment</span>
          </div>
        </motion.div>

        {/* Glossy Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={showActions ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4"
        >
          <button
            onClick={() => onNavigate && onNavigate("projects")}
            className="glossy-button w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-white flex items-center justify-center space-x-3 text-base shadow-xl group"
          >
            <Rocket className="w-5 h-5 text-cyan-200 group-hover:translate-x-1 transition-transform" />
            <span>Explore Projects</span>
          </button>

          <button
            onClick={() => onNavigate && onNavigate("contact")}
            className="glossy-button-secondary w-full sm:w-auto px-8 py-4 rounded-2xl font-semibold text-cyan-200 hover:text-white flex items-center justify-center space-x-3 text-base"
          >
            <Mail className="w-5 h-5 text-cyan-400" />
            <span>Get In Touch</span>
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-8 flex flex-col items-center justify-center text-cyan-400/80 cursor-pointer"
          onClick={() => onNavigate && onNavigate("about")}
        >
          <span className="text-xs font-mono tracking-widest text-gray-400 uppercase mb-1">
            Scroll to Discover
          </span>
          <ChevronDown className="w-5 h-5 text-cyan-400" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default HeroSection;

