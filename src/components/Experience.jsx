import { motion } from "framer-motion";
import { experience } from "../data";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Where I've worked" title="Experience">
      <div className="timeline">
        {experience.map((job, i) => (
          <motion.div
            key={job.company}
            className="timeline-item"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <div className="timeline-marker" />
            <div className="timeline-card">
              <div className="timeline-card-head">
                <h3>{job.title}</h3>
                <span className="timeline-period">{job.period}</span>
              </div>
              <p className="timeline-company">{job.company}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
