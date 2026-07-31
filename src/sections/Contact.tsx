import { motion } from "framer-motion";
import Section from "./Main";
import { Mail, Phone, MapPin, Send, Sparkles, Globe, MessageSquare } from "lucide-react";

const LinkedinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
  </svg>
);

const ContactSection = () => {
  const contactDetails = [
    {
      icon: Mail,
      label: "Email Address",
      value: "hariharanp@myyahoo.com",
      link: "mailto:hariharanp@myyahoo.com",
    },
    {
      icon: Phone,
      label: "Phone Number",
      value: "+91 93455 44942",
      link: "tel:+919345544942",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Tiruppur, Tamil Nadu, IN",
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: LinkedinIcon,
      label: "LinkedIn Profile",
      value: "linkedin.com/in/hariharanprogrammer",
      link: "https://linkedin.com/in/hariharanprogrammer",
    },
    {
      icon: GithubIcon,
      label: "GitHub Profile",
      value: "github.com/hariharan0007",
      link: "https://github.com/hariharan0007",
    },
  ];

  return (
    <Section
      title="Get In Touch"
      id="contact"
      subtitle="Have a project in mind or looking for a full-stack engineer? Let's connect!"
      decoration="right"
      disableScene
    >
      <div className="max-w-4xl mx-auto space-y-10 text-left">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glossy-card rounded-3xl p-6 sm:p-8 border border-cyan-500/20 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Direct Channels</h3>
              </div>

              <div className="space-y-4">
                {contactDetails.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <div key={idx} className="p-3.5 rounded-2xl glossy-pill border border-cyan-500/15 flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-300">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-cyan-400/70 uppercase block">
                          {item.label}
                        </span>
                        {item.link ? (
                          <a
                            href={item.link}
                            className="text-sm font-medium text-white hover:text-cyan-300 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-sm font-medium text-white">{item.value}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Social Profiles Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glossy-card rounded-3xl p-6 sm:p-8 border border-cyan-500/20 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Social Profiles</h3>
              </div>

              <div className="space-y-4">
                {socialLinks.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <div key={idx} className="p-3.5 rounded-2xl glossy-pill border border-cyan-500/15 flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-300">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-cyan-400/70 uppercase block">
                          {item.label}
                        </span>
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-medium text-white hover:text-cyan-300 transition-colors"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-cyan-500/20 text-xs font-mono text-cyan-400 flex items-center justify-between">
              <span className="flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Open for worldwide remote roles</span>
              </span>
            </div>
          </motion.div>
        </div>

        {/* CTA Buttons Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glossy-card rounded-3xl p-8 border border-cyan-500/30 text-center flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="text-left">
            <h4 className="text-xl font-extrabold text-white mb-1">Ready to build something amazing?</h4>
            <p className="text-sm text-gray-300 font-light">Send an email or connect on LinkedIn to get started.</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:hariharanp@myyahoo.com"
              className="glossy-button px-6 py-3.5 rounded-2xl text-sm font-bold text-white flex items-center space-x-2 shadow-lg"
            >
              <Send className="w-4 h-4" />
              <span>Send Email</span>
            </a>
            <a
              href="https://linkedin.com/in/hariharanprogrammer"
              target="_blank"
              rel="noreferrer"
              className="glossy-button-secondary px-6 py-3.5 rounded-2xl text-sm font-semibold text-cyan-300 hover:text-white flex items-center space-x-2"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default ContactSection;

