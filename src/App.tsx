import { MotionConfig } from "framer-motion";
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

function App() {
  const handleNavigate = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip">
        <CyberpunkGrid />
        <ProgressBar />
        <ScrollToTop />
        <Navigation onNavigate={handleNavigate} />
        <main className="relative z-10">
          <HeroSection onNavigate={handleNavigate} />
          <AboutSection />
          <ExperienceSection />
          <ProjectSection />
          <SkillSection />
          <EducationSection />
          <CertificateSection />
          <AwardsSection />
          <ContactSection />
        </main>
        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}

export default App;
