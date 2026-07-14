"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/app/_data/portfolio";
import styles from "./Skills.module.scss";

const categoryIcons: Record<string, string> = {
  Frontend: "⚡",
  Backend: "🔧",
  Tools: "🛠",
};

export default function Skills() {
  return (
    <section className={`section ${styles.section}`} id="skills">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Skills</span>
          <h2 className="section-title">Technologies I work with</h2>
          <p className="section-subtitle">
            A toolkit I use to design, build, and ship reliable software.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {portfolio.skills.map((group, i) => (
            <motion.div
              key={group.category}
              className={`${styles.card} glass-card`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.icon}>{categoryIcons[group.category] ?? "💻"}</span>
                <h3>{group.category}</h3>
              </div>
              <ul>
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
