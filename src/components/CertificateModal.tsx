import Modal from "./Modal";

export interface CertificateData {
  title: string;
  issuer: string;
  date: string;
  skills: string[];
  credentialId: string;
  description: string;
}

interface CertificateModalProps {
  cert: CertificateData;
  onClose: () => void;
}

const CertificateModal = ({ cert, onClose }: CertificateModalProps) => (
  <Modal title={cert.title} onClose={onClose}>
    <p className="text-gray-400">
      {cert.issuer}, {cert.date}
    </p>
    <p className="mt-5 leading-relaxed">{cert.description}</p>
    <ul className="mt-6 flex flex-wrap gap-2">
      {cert.skills.map((skill) => (
        <li key={skill} className="tag">
          {skill}
        </li>
      ))}
    </ul>
    <p className="mt-7 border-t border-white/10 pt-5 text-sm text-gray-400">
      Credential ID <span className="ml-2 font-mono text-gray-200">{cert.credentialId}</span>
    </p>
  </Modal>
);

export default CertificateModal;
