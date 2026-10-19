import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

type SectionProps = {
  title: string;
  children: React.ReactNode;
  id: string;
  scene?: React.ReactNode;
  bgColor?: string;
  decoration?: "left" | "right" | "center" | "none";
  fullWidth?: boolean;
  disableScene?: boolean;
  subtitle?: string;
  allowOverflow?: boolean;
  quietHeading?: boolean;
};

const Section = ({
  title,
  children,
  id,
  scene,
  bgColor = "bg-transparent",
  decoration = "none",
  fullWidth = false,
  disableScene = false,
  subtitle,
  allowOverflow = false,
  quietHeading = false,
}: SectionProps) => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: false,
  });

  const [hasBeenViewed, setHasBeenViewed] = useState(false);

  useEffect(() => {
    if (inView) {
      setHasBeenViewed(true);
    }
  }, [inView]);

  const getDecorationOrbs = () => {
    switch (decoration) {
      case "left":
        return (
          <>
            <div className="glow-orb-cyan w-96 h-96 -top-20 -left-20 opacity-40" />
            <div className="glow-orb-purple w-80 h-80 bottom-10 left-1/3 opacity-30" />
          </>
        );
      case "right":
        return (
          <>
            <div className="glow-orb-cyan w-96 h-96 -bottom-20 -right-20 opacity-40" />
            <div className="glow-orb-purple w-80 h-80 top-10 right-1/3 opacity-30" />
          </>
        );
      case "center":
        return (
          <>
            <div className="glow-orb-cyan w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />
          </>
        );
      default:
        return (
          <>
            <div className="glow-orb-cyan w-80 h-80 top-10 right-10 opacity-30" />
          </>
        );
    }
  };

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`min-h-screen flex flex-col justify-center items-center py-20 px-4 md:px-8 relative ${bgColor} ${
        allowOverflow ? "overflow-hidden lg:overflow-visible" : "overflow-hidden"
      } w-full`}
    >
      {getDecorationOrbs()}

      {!disableScene && scene && (
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">{scene}</div>
      )}

      <div
        className={`${
          fullWidth ? "w-full max-w-7xl" : "w-full max-w-5xl"
        } mx-auto text-center relative z-10`}
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView || hasBeenViewed ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col items-center justify-center"
        >
          {/* Section Indicator Pill */}
          <div className="glossy-pill px-4 py-1.5 rounded-full text-xs font-mono text-cyan-400 mb-4 inline-flex items-center space-x-2 tracking-widest uppercase shadow-lg shadow-cyan-500/10">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>{`// ${id}`}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
            {quietHeading ? (
              <span>{title}</span>
            ) : (
              <span className="text-gradient-cyan drop-shadow-[0_10px_20px_rgba(0,191,255,0.3)]">
                {title}
              </span>
            )}
          </h2>

          {subtitle && (
            <p className="text-gray-400 max-w-xl text-sm md:text-base font-normal">
              {subtitle}
            </p>
          )}

          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mt-4 rounded-full" />
        </motion.div>

        {/* Section Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView || hasBeenViewed ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {children}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Section;

