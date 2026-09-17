import { useState } from "react";
import Section from "./Main";
import PerspectiveCarousel from "../components/PerspectiveCarousel";
import ProjectModal, { ProjectData } from "../components/ProjectModal";
import { FolderGit2, ExternalLink, Sparkles, Layers, Zap, Info } from "lucide-react";

const ProjectSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  const categories = ["All", "Full-Stack", "3D & Web", "AI & Realtime"];

  const projects: ProjectData[] = [
    {
      title: "E-Commerce Platform",
      category: "Full-Stack",
      description:
        "A modern full-stack e-commerce application featuring secure payment integration, user authentication, inventory management, and an interactive admin dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      status: "Production Ready",
      metric: "⚡ 99/100 Lighthouse",
      github: "https://github.com/Hariharan0007",
      demo: "https://example.com",
      highlights: [
        "Stripe payment gateway integration with webhooks",
        "JWT multi-tenant role-based access control (RBAC)",
        "Automated MongoDB database indexing & query caching",
        "99/100 Lighthouse web performance score",
      ],
    },
    {
      title: "3D Cyberpunk Portfolio Website",
      category: "3D & Web",
      description:
        "An immersive personal portfolio featuring interactive Three.js 3D canvas models, Framer Motion animations, and a sleek glossy glassmorphism user interface.",
      tech: ["Three.js", "React", "Framer Motion", "TypeScript", "Tailwind"],
      status: "Live Project",
      metric: "🔥 60 FPS 3D Engine",
      github: "https://github.com/Hariharan0007",
      demo: "https://example.com",
      highlights: [
        "Multi-shell R3F geometric canvas rendering engine",
        "3D Oval Elliptical Orbital Carousel physics deck",
        "Theme Engine supporting Stealth Black persistent mode",
        "Responsive WebGL viewport optimization for mobile",
      ],
    },
    {
      title: "Real-Time Collaboration Platform",
      category: "AI & Realtime",
      description:
        "A high-throughput messaging & video workspace with real-time room channels, WebRTC audio/video calls, and end-to-end event broadcasting.",
      tech: ["Socket.io", "WebRTC", "Express", "React", "Redis"],
      status: "Production Ready",
      metric: "⚡ < 20ms Latency",
      github: "https://github.com/Hariharan0007",
      demo: "https://example.com",
      highlights: [
        "WebRTC peer-to-peer audio and video streaming",
        "Redis Pub/Sub adapter for distributed socket rooms",
        "Sub-20ms instant messaging latency over WebSockets",
        "End-to-end active participant status broadcasting",
      ],
    },
    {
      title: "AI Analytics Dashboard",
      category: "AI & Realtime",
      description:
        "A data visualization platform providing machine learning predictions, real-time metrics streaming, and customizable report widgets.",
      tech: ["Python", "FastAPI", "React", "TensorFlow", "PostgreSQL"],
      status: "Production Ready",
      metric: "📊 Realtime Analytics",
      github: "https://github.com/Hariharan0007",
      demo: "https://example.com",
      highlights: [
        "FastAPI async backend for machine learning inference",
        "Live chart streaming widgets with Recharts",
        "Customizable user analytics dashboard layouts",
        "PostgreSQL time-series query optimization",
      ],
    },
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <Section
      title="Featured Projects"
      id="projects"
      subtitle="Selected works demonstrating full-stack architecture, 3D graphics, and responsive UI design."
      decoration="right"
      disableScene
      fullWidth={true}
      allowOverflow
    >
      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-2xl text-xs font-mono font-bold transition-all duration-300 ${
              activeCategory === cat
                ? "glossy-button text-white shadow-lg shadow-cyan-500/20 scale-105"
                : "glossy-pill text-gray-300 hover:text-cyan-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 3D Coverflow Carousel Container */}
      <PerspectiveCarousel
        items={filteredProjects}
        isPausedOverride={!!selectedProject}
        keyExtractor={(project) => project.title}
        renderItem={(project, isActive) => (
          <div
            className={`rounded-3xl p-6 sm:p-8 border flex flex-col justify-between group transition-all duration-300 shadow-2xl backdrop-blur-2xl ${
              isActive
                ? "border-cyan-400/70 bg-[#080e1b] bg-gradient-to-b from-[#0c1629] via-[#080d19] to-[#04070f] shadow-[0_15px_50px_rgba(0,191,255,0.25)] ring-1 ring-cyan-400/40"
                : "border-cyan-500/30 bg-[#070b16] opacity-80 hover:opacity-100"
            }`}
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-cyan-400/80 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 block">
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 hover:text-white hover:bg-cyan-500/30 transition-all flex items-center space-x-1"
                    title="Deep Dive Details"
                  >
                    <Info className="w-4 h-4" />
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 hover:text-white hover:bg-cyan-500/20 transition-all"
                    title="View Source Code"
                  >
                    <FolderGit2 className="w-4 h-4" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 hover:text-white hover:bg-cyan-500/20 transition-all"
                    title="View Live Demo"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Title & Performance Metric Badge */}
              <div className="flex items-center justify-between mb-2">
                <h3
                  onClick={() => setSelectedProject(project)}
                  className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  {project.title}
                </h3>
              </div>

              <div className="mb-4">
                <span className="text-[11px] font-mono text-cyan-300 bg-cyan-500/15 px-2.5 py-0.5 rounded-md border border-cyan-400/30 inline-flex items-center space-x-1">
                  <Zap className="w-3 h-3 text-cyan-300" />
                  <span>{project.metric}</span>
                </span>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light">
                {project.description}
              </p>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-cyan-500/20">
              {project.tech.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="px-3 py-1 rounded-full text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 flex items-center space-x-1"
                >
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      />
    </Section>
  );
};

export default ProjectSection;

