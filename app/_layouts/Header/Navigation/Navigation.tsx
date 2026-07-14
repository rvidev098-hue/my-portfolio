"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MdOutlineClose } from "react-icons/md";
import { portfolio } from "@/app/_data/portfolio";
import "./Navigation.scss";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`nav ${isScrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <Link href="#home" className="nav__logo" onClick={closeMenu}>
          <span className="nav__logoMark">R</span>
          <span className="nav__logoText">avi</span>
        </Link>

        <nav className={`nav__links ${isMenuOpen ? "nav__links--open" : ""}`}>
          <ul>
            {portfolio.nav.map((item, i) => (
              <li key={item.href}>
                <Link href={item.href} onClick={closeMenu}>
                  <span className="nav__num">{String(i + 1).padStart(2, "0")}.</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="#contact" className="nav__cta btn btn-primary" onClick={closeMenu}>
            Hire Me
          </Link>
        </nav>

        <button
          className="nav__toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <MdOutlineClose /> : <span className="nav__hamburger" />}
        </button>
      </div>
    </header>
  );
}
