import { motion } from "framer-motion";
import { profile, certifications } from "../data";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow="Get to know me" title="About Me">
      <div className="about-grid">
        <motion.p
          className="about-summary"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          {profile.summary}
        </motion.p>
        <motion.div
          className="about-card"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <h3>Certifications</h3>
          <ul>
            {certifications.map((cert) => (
              <li key={cert.name}>{cert.name}</li>
            ))}
          </ul>
          <h3>Location</h3>
          <p>{profile.location}</p>
        </motion.div>
      </div>
    </Section>
  );
}
