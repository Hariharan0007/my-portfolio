import React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Download,
  FileText,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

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
          className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-3xl glossy-card border border-cyan-400/50 shadow-[0_0_80px_rgba(0,191,255,0.4)] p-6 sm:p-8 space-y-6 text-left z-[100000]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 hover:text-white hover:bg-cyan-500/20 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center space-x-3 border-b border-cyan-500/20 pb-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shadow-inner">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white">
                Hariharan P — Software Engineering Resume
              </h2>
              <p className="text-xs font-mono text-cyan-300">
                Full-Stack Developer • React, Node.js, TypeScript & Cloud
                Architecture
              </p>
            </div>
          </div>

          {/* Quick Summary Highlights */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Executive Qualifications</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-200 flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Full Stack Developer @ Prodoc AI (Oct 2025 - Present)
                </span>
              </div>
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-200 flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Former FullStack Developer @ 5C Network (2023 - 2025)
                </span>
              </div>
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-200 flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  B.E. Computer Science & Engineering (Nov 2020 - Nov 2024)
                </span>
              </div>
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-200 flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Proven 35% API latency reduction & 0% rollback incidents
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Document Preview Box */}
          <div className="p-6 rounded-2xl bg-[#050b14] border border-cyan-500/25 space-y-4 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
              <FileText className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">
                Official Curriculum Vitae
              </h3>
              <p className="text-gray-400 text-xs font-light max-w-md mx-auto">
                Includes full career timeline, project technical specifications,
                education details, and verified technical credentials.
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-cyan-500/20 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-cyan-500/30 text-gray-300 hover:text-white text-xs font-mono font-bold"
            >
              Close Quick Peek
            </button>

            <div className="flex items-center space-x-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl glossy-button text-white text-xs font-mono font-bold flex items-center space-x-2 shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Resume</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body,
  );
};

export default ResumeModal;
