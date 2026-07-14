"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/app/_data/portfolio";
import styles from "./Experience.module.scss";

export default function Experience() {
  return (
    <section className={`section ${styles.section}`} id="experience">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Experience</span>
          <h2 className="section-title">Where I&apos;ve worked</h2>
        </motion.div>

        <div className={styles.timeline}>
          {portfolio.experience.map((job, i) => (
            <motion.div
              key={`${job.company}-${job.role}`}
              className={styles.item}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className={styles.marker} />
              <div className={styles.content}>
                <span className={styles.period}>{job.period}</span>
                <h3>
                  {job.role}{" "}
                  <span className={styles.at}>@ {job.company}</span>
                </h3>
                <p>{job.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
