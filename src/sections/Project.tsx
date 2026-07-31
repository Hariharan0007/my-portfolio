import { motion } from "framer-motion";
import Section from "./Main";
import { FolderGit2, ExternalLink, Sparkles, Layers } from "lucide-react";

const ProjectSection = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A modern full-stack e-commerce application featuring secure payment integration, user authentication, inventory management, and an interactive admin dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      status: "Production Ready",
      github: "https://github.com",
      demo: "https://example.com",
    },
    {
      title: "3D Cyberpunk Portfolio Website",
      description:
        "An immersive personal portfolio featuring interactive Three.js 3D canvas models, Framer Motion animations, and a sleek glossy glassmorphism user interface.",
      tech: ["Three.js", "React", "Framer Motion", "TypeScript", "Tailwind"],
      status: "Live Project",
      github: "https://github.com",
      demo: "https://example.com",
    },
    {
      title: "Real-Time Collaboration Platform",
      description:
        "A high-throughput messaging & video workspace with real-time room channels, WebRTC audio/video calls, and end-to-end event broadcasting.",
      tech: ["Socket.io", "WebRTC", "Express", "React", "Redis"],
      status: "Production Ready",
      github: "https://github.com",
      demo: "https://example.com",
    },
    {
      title: "AI Analytics Dashboard",
      description:
        "A data visualization platform providing machine learning predictions, real-time metrics streaming, and customizable report widgets.",
      tech: ["Python", "FastAPI", "React", "TensorFlow", "PostgreSQL"],
      status: "Production Ready",
      github: "https://github.com",
      demo: "https://example.com",
    },
  ];

  return (
    <Section
      title="Featured Projects"
      id="projects"
      subtitle="Selected works demonstrating full-stack architecture, 3D graphics, and responsive UI design."
      decoration="right"
      disableScene
    >
      <div className="grid md:grid-cols-2 gap-8 text-left">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glossy-card glossy-card-hover rounded-3xl p-6 sm:p-8 border border-cyan-500/20 flex flex-col justify-between group"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                    <Layers className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-cyan-400/80 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                    {project.status}
                  </span>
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

              {/* Title & Description */}
              <h3 className="text-xl font-extrabold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                {project.title}
              </h3>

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
      </div>
    </Section>
  );
};

export default ProjectSection;

