"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/app/_data/portfolio";
import styles from "./About.module.scss";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">About</span>
          <h2 className="section-title">{portfolio.about.heading}</h2>
        </motion.div>

        <div className={styles.bento}>
          <motion.div
            className={`${styles.bentoMain} glass-card`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {portfolio.about.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </motion.div>

          {portfolio.about.highlights.map((item, i) => (
            <motion.div
              key={item.label}
              className={`${styles.bentoStat} glass-card`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
            >
              <span className={styles.value}>{item.value}</span>
              <span className={styles.label}>{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
