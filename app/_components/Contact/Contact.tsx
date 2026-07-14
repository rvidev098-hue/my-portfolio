"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { HiEnvelope, HiMapPin } from "react-icons/hi2";
import { portfolio } from "@/app/_data/portfolio";
import styles from "./Contact.module.scss";

export default function Contact() {
  return (
    <section className={`section ${styles.section}`} id="contact">
      <div className="container">
        <motion.div
          className={styles.inner}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let&apos;s work together</h2>
          <p className={styles.text}>
            I&apos;m open to new opportunities and interesting projects. Whether
            you have a question or just want to say hi, feel free to reach out.
          </p>

          <Link href={`mailto:${portfolio.email}`} className="btn btn-primary">
            <HiEnvelope /> Say Hello
          </Link>

          <div className={styles.details}>
            <span>
              <HiMapPin /> {portfolio.location}
            </span>
            <span>
              <HiEnvelope /> {portfolio.email}
            </span>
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
      </div>
    </section>
  );
}
