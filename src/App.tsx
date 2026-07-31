import { useScroll, useTransform } from "framer-motion";
import { colors } from "./utils/Constants";
import { useEffect } from "react";
import CursorTrail from "./utils/CursorTrail";
import CyberpunkGrid from "./components/CyberpunkGrid";
import ProgressBar from "./components/ProgressBar";
import ScrollToTop from "./components/ScrollToTop";
import HeroSection from "./sections/Hero";
import AboutSection from "./sections/About";
import SkillSection from "./sections/Skill";
import ProjectSection from "./sections/Project";
import ExperienceSection from "./sections/Experience";
import EducationSection from "./sections/Education";
import CertificateSection from "./sections/Certificates";
import AwardsSection from "./sections/Awards";
import ContactSection from "./sections/Contact";

import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

// Import local font CSS
import "./assets/fonts/fonts.css";

function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div
      className="relative w-full min-h-screen"
      style={{ backgroundColor: colors.cyberpunk_primary }}
    >
      <CyberpunkGrid />
      <CursorTrail />
      <ProgressBar />
      <ScrollToTop />
      <Navigation onNavigate={handleNavigate} />
      <div className="relative z-10">
        <HeroSection opacity={opacity} onNavigate={handleNavigate} />
        <AboutSection />
        <SkillSection />
        <ProjectSection />
        <ExperienceSection />
        <EducationSection />
        <CertificateSection />
        <AwardsSection />
        <ContactSection />
        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}

export default App;
