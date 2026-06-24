import { motion } from "framer-motion";

export default function AuroraBackground() {
  return (
    <div className="aurora-bg" aria-hidden="true">
      <motion.div
        className="aurora-blob blob-a"
        animate={{ x: [0, 80, -40, 0], y: [0, -60, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="aurora-blob blob-b"
        animate={{ x: [0, -100, 60, 0], y: [0, 50, -30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="aurora-blob blob-c"
        animate={{ x: [0, 60, -80, 0], y: [0, 40, 70, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="grid-overlay" />
    </div>
  );
}
