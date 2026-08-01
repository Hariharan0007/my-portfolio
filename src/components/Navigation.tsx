import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Code2,
  FolderGit2,
  Briefcase,
  GraduationCap,
  Mail,
  X,
  Menu,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Trophy,
} from "lucide-react";

import ThemeSwitcher from "./ThemeSwitcher";

interface NavigationProps {
  onNavigate: (sectionId: string) => void;
}

const Navigation = ({ onNavigate }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  const menuItems = [
    { id: "about", label: "About", sub: "Bio & Background", icon: User, color: "#00BFFF", num: "01" },
    { id: "skills", label: "Skills", sub: "Technologies & Stack", icon: Code2, color: "#00FF88", num: "02" },
    { id: "projects", label: "Projects", sub: "Portfolio & Demos", icon: FolderGit2, color: "#FF6B6B", num: "03" },
    { id: "experience", label: "Experience", sub: "Career & Leadership", icon: Briefcase, color: "#4ECDC4", num: "04" },
    { id: "education", label: "Education", sub: "Academic Records", icon: GraduationCap, color: "#45B7D1", num: "05" },
    { id: "certificates", label: "Certificates", sub: "Credentials & Courses", icon: ShieldCheck, color: "#F7B731", num: "06" },
    { id: "awards", label: "Awards", sub: "Honors & Wins", icon: Trophy, color: "#A388EE", num: "07" },
    { id: "contact", label: "Contact", sub: "Get In Touch", icon: Mail, color: "#96CEB4", num: "08" },
  ];

  // Scroll position & active section detector
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Section scroll spy logic
      const sections = ["hero", ...menuItems.map((item) => item.id)];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    onNavigate(sectionId);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      {/* Fixed Top Header Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 py-3 flex items-center justify-between ${
          scrolled
            ? "bg-[#070b14]/85 backdrop-blur-2xl border-b border-cyan-500/25 shadow-2xl py-3"
            : "py-4 bg-gradient-to-b from-[#070b14]/90 to-transparent"
        }`}
      >
        {/* Brand Logo */}
        <button
          onClick={() => handleNavigate("hero")}
          className="flex items-center space-x-3 px-4 py-2 rounded-2xl glossy-card border border-cyan-500/30 group hover:border-cyan-400 transition-all shadow-lg"
        >
          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 group-hover:rotate-12 transition-transform shadow-inner">
            <Sparkles className="w-4 h-4 text-cyan-300" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-mono text-xs font-bold text-gradient-cyan tracking-widest uppercase">
              HARIHARAN P
            </span>
            <span className="text-[10px] text-cyan-400/70 font-mono leading-none">
              Full Stack Dev
            </span>
          </div>
        </button>

        {/* Center Desktop Navigation Pill Bar */}
        <nav className="hidden lg:flex items-center space-x-1 px-3 py-1.5 rounded-full glossy-card border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 relative">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 relative ${
                  isActive
                    ? "text-white font-bold"
                    : "text-gray-300 hover:text-cyan-300 hover:bg-cyan-500/10"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/30 via-sky-500/25 to-cyan-500/30 border border-cyan-400/50 shadow-[0_0_15px_rgba(0,191,255,0.4)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions & Menu Trigger Button */}
        <div className="flex items-center space-x-3">
          <ThemeSwitcher />

          <button
            onClick={() => handleNavigate("contact")}
            className="hidden sm:flex glossy-button px-5 py-2.5 rounded-2xl text-xs font-bold text-white shadow-xl shadow-cyan-500/20 items-center space-x-2"
          >
            <Mail className="w-4 h-4" />
            <span>Hire Me</span>
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-3 rounded-2xl glossy-card border border-cyan-400/40 hover:border-cyan-300 transition-all shadow-xl text-cyan-300 hover:text-white group flex items-center justify-center"
            aria-label="Toggle Navigation Drawer"
          >
            {isOpen ? (
              <X className="w-5 h-5 group-hover:scale-110 transition-transform text-cyan-300" />
            ) : (
              <Menu className="w-5 h-5 group-hover:scale-110 transition-transform text-cyan-300" />
            )}
          </button>
        </div>
      </header>

      {/* Overlay Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Ultra Glossy Right Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="fixed top-0 right-0 h-full w-84 sm:w-96 bg-[#080d1a]/95 backdrop-blur-2xl border-l border-cyan-400/40 z-50 flex flex-col shadow-[0_0_80px_rgba(0,191,255,0.3)] overflow-hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 26, stiffness: 280 }}
          >
            {/* Ambient Background Orbs inside drawer */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Drawer Top Header */}
            <div className="relative z-10 p-6 border-b border-cyan-500/25 bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-transparent flex items-center justify-between shadow-lg">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-inner">
                  <Sparkles className="w-5 h-5 text-cyan-300" />
                </div>
                <div>
                  <h2 className="text-white font-extrabold text-base font-mono tracking-wider">
                    NAVIGATION
                  </h2>
                  <div className="flex items-center space-x-1.5 text-[10px] text-cyan-300 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span>SYSTEM READY • SELECT SECTION</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-2xl glossy-card border border-cyan-500/30 text-cyan-300 hover:text-white hover:border-cyan-300 transition-all shadow-md group"
                aria-label="Close Navigation"
              >
                <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>

            {/* Menu Links List */}
            <div className="relative z-10 flex-1 p-5 sm:p-6 overflow-y-auto space-y-3">
              {menuItems.map((item, index) => {
                const IconComponent = item.icon;
                const isActive = activeSection === item.id;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <button
                      onClick={() => handleNavigate(item.id)}
                      className={`w-full flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 group relative overflow-hidden ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-500/25 via-blue-500/20 to-cyan-500/10 border-cyan-400/70 shadow-[0_0_25px_rgba(0,191,255,0.25)] text-white"
                          : "glossy-card glossy-card-hover border-cyan-500/20 text-gray-300 hover:text-white"
                      }`}
                    >
                      {/* Glossy hover shimmer line */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                      <div className="flex items-center space-x-4">
                        <div
                          className="w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-md"
                          style={{
                            backgroundColor: `${item.color}25`,
                            border: `1px solid ${item.color}60`,
                            boxShadow: isActive ? `0 0 15px ${item.color}50` : "none",
                          }}
                        >
                          <IconComponent
                            className="w-5 h-5"
                            style={{ color: item.color }}
                          />
                        </div>
                        <div className="text-left">
                          <span className="font-bold text-sm sm:text-base block text-white group-hover:text-cyan-200 transition-colors">
                            {item.label}
                          </span>
                          <span className="text-[11px] text-cyan-400/70 font-mono block">
                            {item.sub}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span className="text-[11px] font-mono font-semibold text-cyan-500/60 group-hover:text-cyan-300 transition-colors">
                          {item.num}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 ${
                            isActive ? "text-cyan-300" : "text-gray-500 group-hover:text-cyan-300"
                          }`}
                        />
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Drawer Footer Actions */}
            <div className="relative z-10 p-6 border-t border-cyan-500/25 bg-gradient-to-t from-[#060a14] to-transparent space-y-4">
              <button
                onClick={() => handleNavigate("contact")}
                className="w-full glossy-button py-4 rounded-2xl font-extrabold text-white flex items-center justify-center space-x-3 text-sm shadow-2xl group"
              >
                <Mail className="w-4 h-4 text-cyan-200 group-hover:scale-110 transition-transform" />
                <span>Get In Touch</span>
              </button>

              <div className="flex items-center justify-between text-xs font-mono text-cyan-400/60 pt-1">
                <span>HARIHARAN P</span>
                <span>PORTFOLIO v2.0</span>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;



