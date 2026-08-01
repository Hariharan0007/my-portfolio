import React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, Award, Calendar, CheckCircle2, ExternalLink, BadgeCheck } from "lucide-react";

export interface CertificateData {
  title: string;
  issuer: string;
  date: string;
  skills: string[];
  credentialId: string;
  description: string;
}

interface CertificateModalProps {
  cert: CertificateData | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ cert, onClose }) => {
  if (!cert) return null;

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
          className="relative max-w-xl w-full rounded-3xl glossy-card border border-cyan-400/50 shadow-[0_0_80px_rgba(0,191,255,0.4)] p-6 sm:p-8 space-y-6 text-left z-[100000]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 hover:text-white hover:bg-cyan-500/20 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badge Header */}
          <div className="flex items-center space-x-4 pr-8">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-inner shrink-0">
              <BadgeCheck className="w-8 h-8 text-cyan-400" />
            </div>
            <div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-0.5 rounded-full border border-cyan-500/20 inline-block mb-1">
                Verified Credential
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                {cert.title}
              </h2>
              <div className="flex items-center space-x-2 text-xs font-mono text-cyan-300 mt-1">
                <Award className="w-3.5 h-3.5" />
                <span>{cert.issuer}</span>
                <span>•</span>
                <Calendar className="w-3.5 h-3.5" />
                <span>{cert.date}</span>
              </div>
            </div>
          </div>

          {/* Credential ID Box */}
          <div className="p-3.5 rounded-xl bg-[#050b14] border border-cyan-500/25 flex items-center justify-between text-xs font-mono">
            <span className="text-gray-400 uppercase">Credential ID:</span>
            <span className="text-cyan-300 font-bold tracking-wider">{cert.credentialId}</span>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center space-x-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Specialization Scope</span>
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed font-light">
              {cert.description}
            </p>
          </div>

          {/* Competencies Acquired */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
              Competencies Verified
            </h4>
            <div className="flex flex-wrap gap-2">
              {cert.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 flex items-center space-x-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-cyan-500/20 flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-cyan-500/30 text-gray-300 hover:text-white text-xs font-mono font-bold"
            >
              Close
            </button>

            <a
              href={`https://example.com/verify/${cert.credentialId}`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-xl glossy-button text-white text-xs font-mono font-bold flex items-center space-x-2 shadow-lg"
            >
              <span>Verify Online</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};

export default CertificateModal;
