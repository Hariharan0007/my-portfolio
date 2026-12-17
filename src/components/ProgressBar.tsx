import { motion, useScroll } from "framer-motion";

const ProgressBar = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-cyan-400"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

export default ProgressBar;
