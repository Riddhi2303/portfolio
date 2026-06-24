import { motion } from "framer-motion";
import { projects } from "../data";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Things I've built" title="Projects">
      <div className="projects-grid">
        {projects.map((project, i) => (
          <motion.article
            key={project.name}
            className="project-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: (i % 4) * 0.08 }}
            whileHover={{ y: -8 }}
          >
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
