import Modal from "./Modal";

export interface ProjectData {
  title: string;
  /** Says plainly what this is, so concept work never reads as client work. */
  status: "Concept project" | "This website";
  description: string;
  tech: string[];
  highlights: string[];
}

interface ProjectModalProps {
  project: ProjectData;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => (
  <Modal title={project.title} onClose={onClose}>
    <p className="text-cyan-400">{project.status}</p>
    <p className="mt-5 leading-relaxed">{project.description}</p>
    <h4 className="mt-8 font-semibold text-white">
      {project.status === "Concept project" ? "What the design covers" : "How it works"}
    </h4>
    <ul className="mt-3 space-y-2.5 leading-relaxed">
      {project.highlights.map((item) => (
        <li key={item} className="relative pl-6">
          <span className="absolute left-0 top-[0.7em] h-px w-3 bg-cyan-400" />
          {item}
        </li>
      ))}
    </ul>
    <ul className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6" aria-label="Technologies">
      {project.tech.map((tech) => (
        <li key={tech} className="tag">
          {tech}
        </li>
      ))}
    </ul>
  </Modal>
);

export default ProjectModal;
