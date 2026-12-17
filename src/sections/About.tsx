import Section from "./Main";
import CyberpunkTerminal from "../components/CyberpunkTerminal";

const services = [
  {
    title: "Frontend Development",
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
    description: "Streamlining deployment workflows, containerization, and cloud infrastructure.",
    points: [
      "Containerization with Docker & process management",
      "Deployments on Azure, AWS, GCP, Vercel, and Netlify",
      "Automated CI/CD deployment pipelines",
      "Nginx & Apache reverse proxy configuration",
      "SSL certificates, domain setups, and security hardening",
    ],
  },
];

const AboutSection = () => (
  <Section id="about" title="About me">
    <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
      <div className="space-y-5 text-lg leading-relaxed">
        <p className="text-white">
          I like owning a product all the way through: the interface people use, the API behind it,
          and the servers it runs on.
        </p>
        <p className="text-base text-gray-400">
          My whole career so far has been in healthcare technology, where people rely on the software
          to get through their working day. It taught me to look at every feature from the
          user&rsquo;s side first, and to stay with it long after launch.
        </p>
        <p className="text-base text-gray-400">
          When something breaks, I want to find the real cause, not just make the error go away. I
          also enjoy reviewing code and helping teammates get unstuck.
        </p>
      </div>
      <CyberpunkTerminal />
    </div>

    <div className="mt-20 divide-y divide-white/10 border-y border-white/10">
      {services.map((service) => (
        <div key={service.title} className="grid gap-5 py-9 md:grid-cols-[1fr_2fr] md:gap-12">
          <div>
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">{service.description}</p>
          </div>
          <ul className="grid gap-x-10 gap-y-3 text-sm leading-relaxed sm:grid-cols-2">
            {service.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default AboutSection;
