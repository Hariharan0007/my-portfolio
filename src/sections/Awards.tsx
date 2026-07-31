import { motion } from "framer-motion";
import Section from "./Main";
import { Trophy, Star, Sparkles, Award } from "lucide-react";

const AwardsSection = () => {
  const awards = [
    {
      title: "Best Project Innovation Award",
      organization: "Tech Conference 2023",
      date: "2023",
      category: "Innovation",
      description:
        "Awarded for developing an innovative web application using Three.js and React that revolutionized user interaction in e-commerce platforms.",
      impact: "Adopted by 3 major e-commerce platforms with a 45% boost in user engagement.",
      prize: "First Place Prize + Recognition Certificate",
    },
    {
      title: "Hackathon Winner (1st Place)",
      organization: "CodeFest 2022",
      date: "2022",
      category: "Real-Time Systems",
      description:
        "First place in a 48-hour national hackathon for creating a high-concurrency collaboration platform with low-latency WebRTC video.",
      impact: "Solution deployed by 2 tech startups serving 10,000+ active sessions.",
      prize: "Cash Trophy Prize + Fast-Track Job Offer",
    },
    {
      title: "Outstanding Academic Merit",
      organization: "Dr. N.G.P. Institute of Technology",
      date: "2021",
      category: "Excellence",
      description:
        "Recognized for top-tier academic performance and active leadership in developer workshops and open-source mentoring.",
      impact: "Mentored 15+ junior students and led 5+ community projects.",
      prize: "Honorary Medal & Merit Scholarship",
    },
    {
      title: "Best UI/UX Design Award",
      organization: "Design Challenge 2023",
      date: "2023",
      category: "UI & Aesthetics",
      description:
        "Awarded for crafting an intuitive, high-contrast, accessible digital interface for healthcare telemetry dashboards.",
      impact: "Improved visual accessibility compliance for users with disabilities by 60%.",
      prize: "Design License Grant + Trophy",
    },
    {
      title: "Top Open Source Contributor",
      organization: "GitHub Community",
      date: "2022-2023",
      category: "Community",
      description:
        "Recognized as a prolific contributor across open-source React, Node, and TypeScript library ecosystems.",
      impact: "Over 500+ merged commits and 50+ accepted pull requests.",
      prize: "GitHub Special Distinction & Swag",
    },
  ];

  return (
    <Section
      title="Awards & Recognition"
      id="awards"
      subtitle="Honors, competitive hackathon wins, and community recognitions."
      decoration="left"
      disableScene
    >
      <div className="space-y-6 text-left">
        {awards.map((award, index) => (
          <motion.div
            key={award.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glossy-card rounded-3xl p-6 sm:p-8 border border-cyan-500/20 shadow-2xl relative"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-cyan-500/20 mb-4 gap-3">
              <div className="flex items-center space-x-3.5">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shadow-inner">
                  <Trophy className="w-6 h-6 text-cyan-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {award.title}
                  </h3>
                  <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mt-0.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>{award.organization}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 self-start sm:self-auto">
                <span className="text-[11px] font-mono text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                  {award.category}
                </span>
                <span className="text-[11px] font-mono text-gray-400 bg-gray-800/40 px-3 py-1 rounded-full border border-gray-700/50">
                  {award.date}
                </span>
              </div>
            </div>

            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 font-light">
              {award.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-cyan-500/15">
              <div className="p-3 rounded-2xl glossy-pill border border-cyan-500/15 text-xs">
                <span className="text-cyan-400 font-mono font-semibold block mb-1 flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Realized Impact</span>
                </span>
                <span className="text-gray-300">{award.impact}</span>
              </div>

              <div className="p-3 rounded-2xl glossy-pill border border-cyan-500/15 text-xs">
                <span className="text-cyan-400 font-mono font-semibold block mb-1 flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5" />
                  <span>Recognition / Award</span>
                </span>
                <span className="text-gray-300">{award.prize}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default AwardsSection;

