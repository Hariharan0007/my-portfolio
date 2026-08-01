import { useState } from "react";
import Section from "./Main";
import PerspectiveCarousel from "../components/PerspectiveCarousel";
import CertificateModal, { CertificateData } from "../components/CertificateModal";
import { ShieldCheck, Award, CheckCircle2, Info } from "lucide-react";

const CertificateSection = () => {
  const [selectedCert, setSelectedCert] = useState<CertificateData | null>(null);

  const certificates: CertificateData[] = [
    {
      title: "Advanced React Development",
      issuer: "Meta (Facebook)",
      date: "2023",
      skills: ["React Hooks", "Context API", "Performance Optimization", "Testing"],
      credentialId: "META-REACT-2023-001",
      description:
        "Comprehensive course covering advanced React concepts, state management, and performance optimization techniques.",
    },
    {
      title: "Three.js & 3D Web Mastery",
      issuer: "Three.js Academy",
      date: "2023",
      skills: ["3D Graphics", "WebGL", "Animation", "Shaders"],
      credentialId: "THREE-JS-2023-002",
      description:
        "Complete mastery of Three.js library for creating interactive 3D web experiences and custom GLSL shaders.",
    },
    {
      title: "TypeScript Engineering",
      issuer: "Microsoft Learn",
      date: "2022",
      skills: ["Type System", "Generics", "Advanced Types", "Decorators"],
      credentialId: "MS-TS-2022-003",
      description:
        "Deep dive into TypeScript's type system, advanced features, and architectural best practices for large-scale applications.",
    },
    {
      title: "Web Performance Optimization",
      issuer: "Google Developers",
      date: "2022",
      skills: ["Lighthouse", "Core Web Vitals", "Caching", "Bundle Optimization"],
      credentialId: "GOOGLE-PERF-2022-004",
      description:
        "Optimizing web applications for maximum performance, lower latency, and superior search experience using Core Web Vitals.",
    },
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2023",
      skills: ["Cloud Computing", "AWS Services", "DevOps", "Security"],
      credentialId: "AWS-CP-2023-005",
      description:
        "Foundational understanding of AWS cloud infrastructure, microservices deployment, and serverless architectures.",
    },
    {
      title: "Node.js Backend Architecture",
      issuer: "The Odin Project",
      date: "2022",
      skills: ["Express.js", "MongoDB", "Authentication", "API Design"],
      credentialId: "ODIN-NODE-2022-006",
      description:
        "Complete backend engineering course covering Node.js, Express, middleware design, and database integration.",
    },
  ];

  return (
    <Section
      title="Certifications & Specializations"
      id="certificates"
      subtitle="Verified professional certifications and technical credentials."
      decoration="right"
      disableScene
      fullWidth={true}
    >
      {/* Certificate Modal */}
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />

      <PerspectiveCarousel
        items={certificates}
        isPausedOverride={!!selectedCert}
        keyExtractor={(cert) => cert.title}
        renderItem={(cert, isActive) => (
          <div
            className={`rounded-3xl p-6 sm:p-8 border flex flex-col justify-between group transition-all duration-300 shadow-2xl backdrop-blur-2xl ${
              isActive
                ? "border-cyan-400/70 bg-[#080e1b] bg-gradient-to-b from-[#0c1629] via-[#080d19] to-[#04070f] shadow-[0_15px_50px_rgba(0,191,255,0.25)] ring-1 ring-cyan-400/40"
                : "border-cyan-500/30 bg-[#070b16] opacity-80 hover:opacity-100"
            }`}
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3
                      onClick={() => setSelectedCert(cert)}
                      className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors cursor-pointer"
                    >
                      {cert.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400">
                      <Award className="w-3.5 h-3.5" />
                      <span>{cert.issuer}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 hover:text-white transition-all"
                    title="View Credential Details"
                  >
                    <Info className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-mono text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                    {cert.date}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                {cert.description}
              </p>
            </div>

            {/* Skills Pills */}
            <div className="pt-4 border-t border-cyan-500/20">
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1 rounded-full text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      />
    </Section>
  );
};

export default CertificateSection;

