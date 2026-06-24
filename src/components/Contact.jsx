import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { profile } from "../data";
import Section from "./Section";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Let's connect" title="Get In Touch">
      <motion.div
        className="contact-card"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <p>
          I'm always open to discussing new projects, creative ideas, or
          opportunities to collaborate.
        </p>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>
            <FiMail /> {profile.email}
          </a>
          <a href={`tel:${profile.phone}`}>
            <FiPhone /> {profile.phone}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <FiGithub /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <FiLinkedin /> LinkedIn
          </a>
        </div>
      </motion.div>
      <footer className="footer">
        Designed & built by {profile.name} — {new Date().getFullYear()}
      </footer>
    </Section>
  );
}
