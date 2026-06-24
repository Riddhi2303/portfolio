import { motion } from "framer-motion";
import { skills } from "../data";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="What I work with" title="Skills">
      <div className="skills-grid">
        {skills.map((skill, i) => (
          <motion.span
            key={skill}
            className="skill-pill"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4, delay: (i % 9) * 0.05 }}
            whileHover={{ y: -4, scale: 1.05 }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </Section>
  );
}
