import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { portfolio } from "@/app/_data/portfolio";
import styles from "./Footer.module.scss";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <p className={styles.copyright}>
            © {year} {portfolio.name}. Built with Next.js.
          </p>
          <div className={styles.social}>
            <Link href={portfolio.social.github} target="_blank" aria-label="GitHub">
              <FaGithub />
            </Link>
            <Link href={portfolio.social.linkedin} target="_blank" aria-label="LinkedIn">
              <FaLinkedinIn />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
