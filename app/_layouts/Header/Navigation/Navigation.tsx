"use client";
import { useEffect, useState, Fragment } from "react";
import Link from "next/link";
import { Container, Image } from "react-bootstrap";
import Navbar from "react-bootstrap/Navbar";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineClose } from "react-icons/md";
import { SlArrowLeft } from "react-icons/sl";
import { useWindowSize } from "../../../_hooks/useWindowSizeNew";
import {
  PiArrowCircleRightThin,
  PiArrowCircleUpRightThin,
} from "react-icons/pi";
import "./Navigation.scss";
import { FaCaretDown } from "react-icons/fa6";
import { RiArrowDropDownLine } from "react-icons/ri";
import { BsChevronDown } from "react-icons/bs";

const Navigation = ({ ...props }) => {
  //console.log('props Navigation', props);

  const { widthType } = useWindowSize();
  const isMobile = widthType < 1199;
  const [activeDropdown, setActiveDropdown] = useState<{
    [key: number]: boolean;
  }>({});
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);
  // const [ctaHovered, setCtaHovered] = useState<Boolean>(false);
  // const [isLocationMobileOpen, setIsLocationMobileOpen] = useState(false);
  // const [isServiceMobileOpen, setIsServiceMobileOpen] = useState(false);
  // const [isAboutMobileOpen, setIsAboutMobileOpen] = useState(false);
  // const [showDropdown, setShowDropdown] = useState(false);
  const [showAboutDropdown, setShowAboutDropdown] = useState(false);
  const [activeMenu, setActiveMenu] = useState<
    "main" | "ProfessionalPlan" | "Resources"
  >("main");

  // const toggleDropdown = (id: number) => {
  //   setActiveDropdown((prev) => ({
  //     ...Object.fromEntries(Object.keys(prev).map((key) => [key, false])),
  //     [id]: !prev[id],
  //   }));
  // };

  const handleOpenMenu = () => {
    setIsAnimatingOut(false);
    setIsMobileMenuOpen(true);
  };

  // const handleBackMenu = () => {
  //   setIsAnimatingOut(true);
  //   setTimeout(() => {
  //     setIsMobileMenuOpen(false);
  //     setIsAnimatingOut(false);
  //     setIsLocationMobileOpen(false);
  //   }, 300);
  // };

  const handleCloseMenu = () => {
    setIsMobileMenuOpen(false);
    setIsAnimatingOut(false);
    setActiveMenu("main");
  };

  useEffect(() => {
    if (widthType >= 119 && isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
      setActiveMenu("main");
      setIsAnimatingOut(false);
    }
  }, [widthType]);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50); // threshold = 50px
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  //
  const [openDropdown, setOpenDropdown] = useState(false);
  const [openDropdownCall, setOpenDropdownCall] = useState(false);

  const handleDropddownCall = () => {
    setOpenDropdownCall((prev) => !prev);
    setOpenDropdown(false);
  };

  return (
    <Fragment>
      <Navbar expand="xl" className={`main-header`}>
        <div className="container inner-header">
          {/* Logo */}
          <Link href="/" className="navbar-brand">
            <img
              className="mainlogo"
              src={"/images/JH-Woodworks-logo.png"}
              alt="Woodworks"
              width={140}
            />
          </Link>

          <div className="justify-content-center">
            <div className="headerright">
              <div className="d-flex gap-3 new-sm-right d-xl-none d-block">
                <span>
                 
                </span>
                <span>
                  <button
                    className="navbar-toggler nav-toggle"
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleOpenMenu();
                    }}
                  >
                    <span className="navbar-toggler-icon"></span>
                  </button>
                </span>
              </div>

              <div id="basic-navbar-nav">
                {/* Desktop Menu */}
                <ul className="navbar-nav  mb-2 mb-lg-0 d-xl-flex justify-content-start d-none ">
                  <li
                    className="nav-item"
                    onMouseEnter={() => setShowAboutDropdown(true)}
                    onMouseLeave={() => setShowAboutDropdown(false)}
                  >
                    <Link className="nav-link" href="/about">
                      About Us
                    </Link>
                  </li>

                  <li className="nav-item dropdownsec">
                    <Link className="nav-link" href="#">
                      Professional Plan{" "}
                      <span>
                        <BsChevronDown></BsChevronDown>
                      </span>
                    </Link>

                    <ul className="dropdown">
                      <li>
                        <Link href={`/play-systems/`}>
                          Tractor Play System Plans
                        </Link>
                      </li>
                      <li>
                        <Link href={`/pumpkin-barn-plans/`}>
                          Pumpkin Barn Plans
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item ">
                    <Link className="nav-link" href="/products">
                      Products
                    </Link>
                  </li>
                  <li className="nav-item dropdownsec">
                    <Link className="nav-link" href="">
                      Resources{" "}
                      <span>
                        <BsChevronDown></BsChevronDown>
                      </span>
                    </Link>
                    <ul className="dropdown" style={{ maxWidth: "131px" }}>
                      <li>
                        <Link href={`/blogs/`}>Blogs</Link>
                      </li>
                      <li>
                        <Link href={`/faqs/`}>Faqs</Link>
                      </li>
                      <li>
                        <Link href={`/reviews/`}>Reviews</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="/contact-us">
                      Contact Us
                    </Link>
                  </li>
                </ul>

                {/* Mobile Menu */}
                {isMobile && isMobileMenuOpen && (
                  <div
                    className={`mobile-menu-overlay ${
                      isAnimatingOut ? "animate-out" : ""
                    }`}
                  >
                    {/* Header with Back + Close */}
                    <div className="mobile-menu-header d-flex justify-content-between align-items-center p-2">
                      {activeMenu !== "main" && (
                        <button
                          className="btn text-dark fs-4"
                          onClick={() => setActiveMenu("main")}
                        >
                          <SlArrowLeft size={18} />
                        </button>
                      )}
                      <button
                        className="btn text-dark fs-2 ms-auto"
                        onClick={handleCloseMenu}
                      >
                        <MdOutlineClose color="#4B5563" />
                      </button>
                    </div>

                    {/* Main Menu */}
                    {activeMenu === "main" && (
                      <ul className="list-unstyled px-3 pt-4">
                        <li className="mobile-menu-title d-block text-dark fw-bold">
                          <Link href="/about">About Us</Link>
                        </li>
                        <li
                          className="mobile-menu-title d-block text-dark fw-bold"
                          onClick={() => setActiveMenu("ProfessionalPlan")}
                          style={{ cursor: "pointer" }}
                        >
                          Professional Plan
                        </li>
                        <li className="mobile-menu-title d-block text-dark fw-bold">
                          <Link href="/product">Products</Link>
                        </li>
                        <li
                          className="mobile-menu-title d-block text-dark fw-bold"
                          onClick={() => setActiveMenu("Resources")}
                          style={{ cursor: "pointer" }}
                        >
                          Resources
                        </li>
                        <li className="mobile-menu-title d-block text-dark fw-bold">
                          <Link href="/contact-us">Contact Us</Link>
                        </li>
                      </ul>
                    )}

                    {/* Professional Plan Submenu */}
                    {activeMenu === "ProfessionalPlan" && (
                      <div className="mobilenav">
                        <ul className="dropdown">
                          <li>
                            <Link href={`/play-systems/`}>
                              Tractor Play System Plans
                            </Link>
                          </li>
                          <li>
                            <Link href={`/pumpkin-barn-plans/`}>
                              Pumpkin Barn Plans
                            </Link>
                          </li>
                        </ul>
                      </div>
                    )}

                    {/* Resources Submenu */}
                    {activeMenu === "Resources" && (
                      <div className="mobilenav">
                        <ul className="dropdown">
                          <li>
                            <Link href={`/blogs/`}>Blogs</Link>
                          </li>
                          <li>
                            <Link href={`/faqs/`}>Faqs</Link>
                          </li>
                          <li>
                            <Link href={`/reviews/`}>Reviews</Link>
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Desktop CTA */}
          {widthType > 1199 && (
            <div className="locationdropdown ">
              <div className="topright">
                
              </div>
            </div>
          )}
        </div>
      </Navbar>
    </Fragment>
  );
};

export { Navigation };
