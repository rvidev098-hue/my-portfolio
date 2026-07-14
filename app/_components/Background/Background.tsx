"use client";

import styles from "./Background.module.scss";

export default function Background() {
  return (
    <div className={styles.background} aria-hidden>
      <div className={styles.grid} />
      <div className={`${styles.orb} ${styles.orb1}`} />
      <div className={`${styles.orb} ${styles.orb2}`} />
      <div className={`${styles.orb} ${styles.orb3}`} />
      <div className={styles.noise} />
    </div>
  );
}
