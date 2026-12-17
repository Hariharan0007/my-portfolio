import { useState } from "react";
import Section from "./Main";
import PerspectiveCarousel from "../components/PerspectiveCarousel";
import CertificateModal, { CertificateData } from "../components/CertificateModal";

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

const CertificateSection = () => {
  const [selectedCert, setSelectedCert] = useState<CertificateData | null>(null);

  return (
    <Section id="certificates" title="Certifications and specializations">
      {selectedCert && <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />}

      <PerspectiveCarousel
        label="Certificates"
        items={certificates}
        keyExtractor={(cert) => cert.title}
        renderItem={(cert) => (
          <>
            <p className="text-sm tabular-nums text-gray-400">
              {cert.issuer}, {cert.date}
            </p>
            <h3 className="mt-2 text-2xl font-bold">{cert.title}</h3>
            <p className="mt-4 leading-relaxed">{cert.description}</p>
            <button
              onClick={() => setSelectedCert(cert)}
              className="link mt-auto self-start pt-6 text-sm font-medium"
            >
              View details
            </button>
          </>
        )}
      />
    </Section>
  );
};

export default CertificateSection;
