"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { HiArrowRight, HiChevronDown } from "react-icons/hi2";
import { portfolio } from "@/app/_data/portfolio";
import styles from "./Hero.module.scss";

const codeLines = [
  { indent: 0, parts: [{ text: "const", type: "keyword" }, { text: " developer ", type: "plain" }, { text: "=", type: "plain" }, { text: " {", type: "plain" }] },
  { indent: 1, parts: [{ text: "name", type: "property" }, { text: ': "', type: "plain" }, { text: portfolio.name, type: "string" }, { text: '",', type: "plain" }] },
  { indent: 1, parts: [{ text: "role", type: "property" }, { text: ': "', type: "plain" }, { text: portfolio.title, type: "string" }, { text: '",', type: "plain" }] },
  { indent: 1, parts: [{ text: "location", type: "property" }, { text: ': "', type: "plain" }, { text: portfolio.location, type: "string" }, { text: '",', type: "plain" }] },
  { indent: 1, parts: [{ text: "passion", type: "property" }, { text: ': "', type: "plain" }, { text: "building great products", type: "string" }, { text: '",', type: "plain" }] },
  { indent: 1, parts: [{ text: "available", type: "property" }, { text: ": ", type: "plain" }, { text: "true", type: "boolean" }] },
  { indent: 0, parts: [{ text: "};", type: "plain" }] },
];

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className="container">
        <div className={styles.grid}>
          <motion.div
            className={styles.content}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.badge}>
              <span className={styles.dot} />
              Available for work
            </div>

            <p className={styles.greeting}>Hi, I&apos;m</p>
            <h1 className={styles.name}>RAvi</h1>
            <h2 className={styles.title}>
              I craft <span className={styles.highlight}>digital experiences</span> that matter
            </h2>
            <p className={styles.tagline}>{portfolio.tagline}</p>

            <div className={styles.actions}>
              <Link href="#projects" className="btn btn-primary">
                View Projects <HiArrowRight />
              </Link>
              <Link href="#contact" className="btn btn-outline">
                Get In Touch
              </Link>
            </div>

            <div className={styles.social}>
              <Link href={portfolio.social.github} target="_blank" aria-label="GitHub">
                <FaGithub />
              </Link>
              <Link href={portfolio.social.linkedin} target="_blank" aria-label="LinkedIn">
                <FaLinkedinIn />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className={styles.codeBlock}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.codeHeader}>
              <span className={styles.codeDot} data-color="red" />
              <span className={styles.codeDot} data-color="yellow" />
              <span className={styles.codeDot} data-color="green" />
              <span className={styles.codeFilename}>developer.ts</span>
            </div>
            <pre className={styles.code}>
              {codeLines.map((line, i) => (
                <div key={i} className={styles.codeLine} style={{ paddingLeft: `${line.indent * 20}px` }}>
                  <span className={styles.lineNum}>{i + 1}</span>
                  {line.parts.map((part, j) => (
                    <span key={j} className={styles[part.type]}>{part.text}</span>
                  ))}
                </div>
              ))}
            </pre>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          className={styles.scrollHint}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <HiChevronDown />
        </motion.a>
      </div>
    </section>
  );
}
