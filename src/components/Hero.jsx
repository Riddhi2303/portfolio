import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";
import { profile } from "../data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { y: 24, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <motion.div
        className="hero-content"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.span className="eyebrow" variants={item}>
          Hello, I'm
        </motion.span>
        <motion.h1 className="hero-name" variants={item}>
          {profile.name}
        </motion.h1>
        <motion.h2 className="hero-role" variants={item}>
          <span className="gradient-text">{profile.role}</span>
        </motion.h2>
        <motion.p className="hero-tagline" variants={item}>
          {profile.tagline}
        </motion.p>
        <motion.div className="hero-socials" variants={item}>
          <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
            <FiMail />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
        </motion.div>
        <motion.a href="#about" className="scroll-cue" variants={item}>
          <FiArrowDown />
        </motion.a>
      </motion.div>
    </section>
  );
}
