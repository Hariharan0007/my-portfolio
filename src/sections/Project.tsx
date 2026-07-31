import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "./Main";
import { FolderGit2, ExternalLink, Sparkles, Layers, Zap } from "lucide-react";

const ProjectSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Full-Stack", "3D & Web", "AI & Realtime"];

  const projects = [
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
    >
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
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

      <div className="grid md:grid-cols-2 gap-8 text-left">
        <AnimatePresence mode="wait">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glossy-card glossy-card-hover rounded-3xl p-6 sm:p-8 border border-cyan-500/20 flex flex-col justify-between group"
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
                  <h3 className="text-xl font-extrabold text-white group-hover:text-cyan-300 transition-colors">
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
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
};

export default ProjectSection;

