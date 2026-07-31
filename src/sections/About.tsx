import { AboutScene } from "../motions/About";
import { motion, AnimatePresence } from "framer-motion";
import Section from "./Main";
import { useState } from "react";
import {
  Code2,
  Server,
  Smartphone,
  CloudUpload,
  ArrowRight,
  X,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import CyberpunkTerminal from "../components/CyberpunkTerminal";

const AboutSection = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<{
    title: string;
    points: string[];
    icon: any;
  }>({ title: "", points: [], icon: Code2 });

  const services = [
    {
      title: "Frontend Development",
      icon: Code2,
      color: "from-cyan-500 to-blue-600",
      description: "Crafting reactive, pixel-perfect user interfaces with React, TypeScript, and modern styling solutions.",
      points: [
        "Creating responsive interfaces with React, TypeScript, and Tailwind CSS",
        "Building scalable component-based architecture systems",
        "State management with Redux Toolkit, Zustand, and Context API",
        "Optimizing web vitals and client-side application performance",
        "Progressive Web Applications (PWAs) & cross-browser compatibility",
        "Integration with REST APIs, GraphQL, and WebSockets",
      ],
    },
    {
      title: "Backend Engineering",
      icon: Server,
      color: "from-emerald-500 to-teal-600",
      description: "Designing robust server-side architectures, RESTful APIs, and database solutions.",
      points: [
        "Building scalable backend APIs using Node.js, Express, and Python",
        "Database design and optimization (PostgreSQL, MongoDB, Redis)",
        "Authentication systems (JWT, OAuth2, RBAC)",
        "Microservices & event-driven architecture pattern design",
        "Database migrations, ORM modeling (Prisma, TypeORM, SQLAlchemy)",
        "API security, rate limiting, and request validation",
      ],
    },
    {
      title: "Mobile App Development",
      icon: Smartphone,
      color: "from-purple-500 to-indigo-600",
      description: "Developing cross-platform mobile apps for iOS and Android with React Native.",
      points: [
        "Cross-platform mobile applications with React Native",
        "Native mobile integrations and device feature access",
        "Smooth mobile UI animations and gesture interactions",
        "Offline storage and state synchronization",
        "Mobile app performance optimization & store releases",
      ],
    },
    {
      title: "Cloud & DevOps Integration",
      icon: CloudUpload,
      color: "from-amber-500 to-orange-600",
      description: "Streamlining deployment workflows, containerization, and cloud infrastructure.",
      points: [
        "Containerization with Docker & process management",
        "Deployments on AWS, GCP, Vercel, and Netlify",
        "Automated CI/CD deployment pipelines",
        "Nginx & Apache reverse proxy configuration",
        "SSL certificates, domain setups, and security hardening",
      ],
    },
  ];

  const openModal = (service: typeof services[0]) => {
    setModalContent({
      title: service.title,
      points: service.points,
      icon: service.icon,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <Section
      title="About Me"
      id="about"
      subtitle="Passionate Full Stack Engineer dedicated to transforming complex ideas into seamless digital experiences."
      scene={<AboutScene />}
      decoration="left"
      disableScene
    >
      <div className="space-y-12 mt-4 text-left">
        {/* Intro Highlight Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glossy-card rounded-2xl p-6 border border-cyan-500/20 col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-3">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <h3 className="text-xl font-bold text-white">Engineering Philosophy</h3>
            </div>
            <p className="text-gray-300 leading-relaxed font-light text-sm md:text-base mb-4">
              I specialize in bridging the gap between elegant frontend interfaces and high-performance backend systems. With a strong foundation in modern web standards and clean software architecture, I build resilient applications designed to scale effortlessly.
            </p>
            <p className="text-gray-400 text-xs md:text-sm">
              Constantly pushing the boundaries of interactive web experiences with 3D elements, glassmorphic UI design, and modern web frameworks.
            </p>
          </div>

          <div className="glossy-card rounded-2xl p-6 border border-cyan-500/20 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                Quick Stats
              </span>
              <div className="text-4xl font-extrabold text-white mb-2 text-gradient-cyan">
                Full-Stack
              </div>
              <p className="text-gray-400 text-sm">
                Versatile expertise covering frontend, backend, mobile, and cloud environments.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-cyan-500/20 flex items-center justify-between text-xs text-cyan-300 font-mono">
              <span>● ALWAYS LEARNING</span>
              <span>● SOLVING PROBLEMS</span>
            </div>
          </div>
        </div>

        {/* Interactive Cyberpunk Terminal */}
        <CyberpunkTerminal />

        {/* Services Grid */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            What I Bring To The Table
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => {
              const IconComp = service.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -4 }}
                  className="glossy-card glossy-card-hover rounded-2xl p-6 border border-cyan-500/20 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center">
                        <IconComp className="w-6 h-6 text-cyan-300" />
                      </div>
                      <span className="text-xs font-mono text-cyan-400/80 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                        Capability 0{index + 1}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-white mb-2">
                      {service.title}
                    </h4>

                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {service.points.slice(0, 3).map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start space-x-2 text-xs text-gray-400">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => openModal(service)}
                    className="glossy-button-secondary py-2.5 px-4 rounded-xl text-xs font-semibold text-cyan-300 hover:text-white flex items-center justify-between transition-all group mt-2"
                  >
                    <span>View Detailed Stack</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glossy-card rounded-3xl max-w-lg w-full p-6 md:p-8 border border-cyan-400/40 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 border-b border-cyan-500/20 mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center">
                    {modalContent.icon && <modalContent.icon className="w-5 h-5 text-cyan-300" />}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white">
                    {modalContent.title}
                  </h3>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-full hover:bg-cyan-500/20 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2 mb-6">
                {modalContent.points.map((point, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl glossy-pill border border-cyan-500/20 flex items-start space-x-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-200">{point}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={closeModal}
                className="glossy-button w-full py-3 rounded-xl text-sm font-bold text-white shadow-lg"
              >
                Close Window
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
};

export default AboutSection;

