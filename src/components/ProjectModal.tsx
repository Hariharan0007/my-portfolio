import React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, FolderGit2, CheckCircle2, Cpu, Zap, ShieldCheck } from "lucide-react";

export interface ProjectData {
  title: string;
  category: string;
  description: string;
  tech: string[];
  status: string;
  metric: string;
  github: string;
  demo: string;
  highlights?: string[];
  architecture?: string;
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  const defaultHighlights = [
    "Modular component architecture designed for scale",
    "Sub-millisecond state updates & optimized render pipeline",
    "Complete responsive design tested across all screen viewports",
    "Continuous deployment ready with clean CI/CD setup",
  ];

  const highlights = project.highlights || defaultHighlights;

  return createPortal(
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl glossy-card border border-cyan-400/50 shadow-[0_0_80px_rgba(0,191,255,0.4)] p-6 sm:p-8 space-y-6 text-left z-[100000]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 hover:text-white hover:bg-cyan-500/20 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="space-y-2 pr-8">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                {project.category}
              </span>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                {project.status}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {project.title}
            </h2>

            <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-cyan-300 bg-cyan-500/15 px-3 py-1 rounded-md border border-cyan-400/30">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>{project.metric}</span>
            </div>
          </div>

          {/* Overview */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center space-x-1">
              <Cpu className="w-4 h-4" />
              <span>Architecture Overview</span>
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed font-light">
              {project.description}
            </p>
          </div>

          {/* Key Features & Engineering Highlights */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center space-x-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Engineering Highlights</span>
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20 text-xs font-mono text-cyan-200 flex items-start space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Senior System Architecture Topology Flow */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center space-x-1">
              <Cpu className="w-4 h-4" />
              <span>System Topology Flow</span>
            </h4>

            <div className="p-4 rounded-2xl bg-[#050a14] border border-cyan-500/30 font-mono text-xs text-cyan-300 shadow-inner space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-center">
                <div className="px-3 py-1.5 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-white font-bold text-[11px]">
                  📱 Client Viewport
                </div>
                <span className="text-cyan-400 font-bold">➔</span>
                <div className="px-3 py-1.5 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-white font-bold text-[11px]">
                  ⚡ API Gateway
                </div>
                <span className="text-cyan-400 font-bold">➔</span>
                <div className="px-3 py-1.5 rounded-xl bg-cyan-500/15 border border-cyan-400/40 text-white font-bold text-[11px]">
                  🚀 Redis Pub/Sub
                </div>
                <span className="text-cyan-400 font-bold">➔</span>
                <div className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold text-[11px]">
                  🗄️ PostgreSQL
                </div>
              </div>

              <div className="text-[10px] text-gray-400 border-t border-cyan-500/20 pt-2 flex items-center justify-between">
                <span>Sub-millisecond pub/sub routing</span>
                <span className="text-emerald-400 font-bold">✓ SSL Encrypted</span>
              </div>
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/30"
                >
                  ⚡ {t}
                </span>
              ))}
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="pt-4 border-t border-cyan-500/20 flex flex-wrap items-center justify-between gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:text-white hover:bg-cyan-500/20 text-xs font-mono font-bold flex items-center space-x-2 transition-all"
            >
              <FolderGit2 className="w-4 h-4" />
              <span>View GitHub Source</span>
            </a>

            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-2.5 rounded-xl glossy-button text-white text-xs font-mono font-bold flex items-center space-x-2 shadow-lg"
            >
              <span>Launch Live Demo</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};

export default ProjectModal;
