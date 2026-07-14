"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { portfolio } from "@/app/_data/portfolio";
import styles from "./Projects.module.scss";

export default function Projects() {
  const featured = portfolio.projects.filter((p) => p.featured);
  const others = portfolio.projects.filter((p) => !p.featured);

  return (
    <section className="section" id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Projects</span>
          <h2 className="section-title">Things I&apos;ve built</h2>
          <p className="section-subtitle">
            A selection of projects that showcase my skills and interests.
          </p>
        </motion.div>

        <div className={styles.featured}>
          {featured.map((project, i) => (
            <motion.article
              key={project.title}
              className={`${styles.featuredCard} glass-card`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className={styles.featuredVisual}>
                <div className={styles.placeholder}>
                  <span>{project.title.charAt(0)}</span>
                </div>
              </div>
              <div className={styles.featuredContent}>
                <span className={styles.featuredLabel}>Featured Project</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className={styles.tags}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className={styles.links}>
                  <Link href={project.githubUrl} aria-label="GitHub">
                    <FaGithub /> Code
                  </Link>
                  <Link href={project.liveUrl} aria-label="Live demo">
                    <FaExternalLinkAlt /> Live Demo
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className={styles.grid}>
          {others.map((project, i) => (
            <motion.article
              key={project.title}
              className={`${styles.card} glass-card`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>{project.title.charAt(0)}</div>
                <div className={styles.cardLinks}>
                  <Link href={project.githubUrl} aria-label="GitHub">
                    <FaGithub />
                  </Link>
                  <Link href={project.liveUrl} aria-label="Live demo">
                    <FaExternalLinkAlt />
                  </Link>
                </div>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className={styles.tags}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
