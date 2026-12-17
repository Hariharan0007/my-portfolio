import { useState } from "react";
import Section from "./Main";
import PerspectiveCarousel from "../components/PerspectiveCarousel";
import ProjectModal, { ProjectData } from "../components/ProjectModal";

const projects: ProjectData[] = [
  {
    title: "E-Commerce Platform",
    status: "Concept project",
    description:
      "A full-stack store with secure payments, user accounts, inventory management and an admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    highlights: [
      "Stripe payments confirmed through webhooks",
      "JWT sign-in with role-based access control",
      "MongoDB indexing and query caching",
    ],
  },
  {
    title: "Real-Time Collaboration Platform",
    status: "Concept project",
    description:
      "A messaging and video workspace with live room channels, audio and video calls, and presence updates.",
    tech: ["Socket.io", "WebRTC", "Express", "React", "Redis"],
    highlights: [
      "Peer-to-peer audio and video over WebRTC",
      "Redis Pub/Sub adapter so rooms can span several servers",
      "Live participant status for everyone in a room",
    ],
  },
  {
    title: "AI Analytics Dashboard",
    status: "Concept project",
    description:
      "A data platform that shows machine learning predictions, streaming metrics and report widgets people can arrange.",
    tech: ["Python", "FastAPI", "React", "TensorFlow", "PostgreSQL"],
    highlights: [
      "Async FastAPI backend for model inference",
      "Charts that update as data streams in",
      "PostgreSQL queries tuned for time-series data",
    ],
  },
  {
    title: "Cyberpunk Portfolio",
    status: "This website",
    description:
      "The site you are looking at, with a 3D card carousel, two interactive terminals and five themes you can switch at any time.",
    tech: ["React", "TypeScript", "Framer Motion", "Tailwind CSS", "Vite"],
    highlights: [
      "Carousel cards placed on an elliptical orbit",
      "Themes driven by CSS variables and remembered between visits",
      "A working command line in the footer: try typing help",
    ],
  },
];

const ProjectSection = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <Section
      id="projects"
      title="Projects"
      subtitle="Concept work that shows how I approach different kinds of systems. My production work is under Experience."
    >
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}

      <PerspectiveCarousel
        label="Projects"
        items={projects}
        keyExtractor={(project) => project.title}
        renderItem={(project) => (
          <>
            <p className="text-sm text-cyan-400">{project.status}</p>
            <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{project.title}</h3>
            <p className="mt-4 leading-relaxed">{project.description}</p>
            <p className="mt-5 text-sm text-gray-400">{project.tech.join(", ")}</p>
            <button
              onClick={() => setSelectedProject(project)}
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

export default ProjectSection;
