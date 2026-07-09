"use client";

import Link from "next/link";
import styles from "./Footer.module.scss";
import clsx from "clsx";
import { Container } from "react-bootstrap";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { MdOutlineCall, MdOutlineEmail, MdOutlineLocationOn } from "react-icons/md";
import { useEffect, useState } from "react";

const Footer = () => {

   const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/js/newsletter.js";
    script.async = true;
    document.head.appendChild(script);
    script.onload = () => setIsLoaded(false);
    script.onerror = () => setError(true);
    return () => {
      document.head.removeChild(script);
    };
  }, ["/js/newsletter.js"]);

  return (
    <section className={clsx(`footermain ${styles.fullbg}`)}>
      <Container>
        <div className={clsx(styles.wrapper)}>
          <div className="row gy-4">
            <div className="col-xl-12">
              <div className={clsx(styles.footerlogo)} >
                <img src="/images/JH-Woodworks-logo.png" alt="JH Woodworks Logo" />
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className={clsx(styles.footerDesc)}>
                <p className={clsx(`mt-4  ${styles.ft4}`)}>Proudly serving Texas families, JH Woodworks creates premium backyard solutions - from chicken coops to play systems, built with care, quality, and craftsmanship.</p>
              </div>
              <div className={clsx(styles.footersocial)}>
                <Link href="#"><FaFacebookF></FaFacebookF> </Link>
                <Link href="#"><FaInstagramSquare></FaInstagramSquare> </Link>
                <Link href="#"><FaLinkedinIn></FaLinkedinIn> </Link>
                <Link href="#"><FaTwitter></FaTwitter></Link>
              </div>
            </div>


            <div className="col-lg-2 col-md-6">

              <div className={clsx(styles.footerlinks)} >
                <h5>Quick Links</h5>
                <ul>
                  <li><Link href="/about">About Us</Link></li>
                  <li><Link href="#">Professional Plan</Link></li>
                  <li><Link href="/products">Products</Link></li>
                  <li><Link href="/blogs">Blogs</Link></li>
                  <li><Link href="/faqs">FAQs</Link></li>
                  <li><Link href="/contact-us">Contact Us</Link> </li>
                </ul>
              </div>
            </div>


            <div className="col-lg-3 col-md-6">
              <div className={clsx(styles.footercontact)} >
                <h5>Contact</h5>

                <p><MdOutlineCall /> <a href="tel:+15128681613"> 512-868-1613</a></p>
                <p><MdOutlineEmail /><a href="mailto:office@jhwoodworks.com">office@jhwoodworks.com</a></p>
                <p><MdOutlineLocationOn />452 Co Rd 219, Florence,<br></br> TX 76527, USA</p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
               <div className={clsx(styles.footerlinks, styles.footerNews)} >
              <h5>Get the latest News,<br></br> events & More</h5>
                      <div className="subscribeform"  >
                <div className="newsletterform"   >
                    <div className="success-message alert alert-success"></div>
                    <div id="imli-form-3iFriAuZbiM6ZbzQs"></div>
                </div>
            </div>
              </div>
            </div>
          </div>

          <div className={clsx(`d-flex flex-wrap justify-content-between  ${styles.footerbottom}`)}>
            <p className="mb-0 text-white">© 2025, jhwoodworks</p>
            <div className={clsx(styles.bottomlink)}>
              <Link href="#" className="text-decoration-none text-light me-3">Refund Policy</Link>
              <Link href="#" className="text-decoration-none text-light me-3">Returns</Link>
              <Link href="#" className="text-decoration-none text-light">Terms of Service</Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Footer;



