
import React, { useState, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import { Helmet, HelmetProvider } from "react-helmet-async";

import { FaMapMarkerAlt } from "react-icons/fa";

import InternshipPage from "./internship";
import FormPage from "./FormPage";
import GetQuote from "./GetQuote";

import About from "./About";
import Services from "./Services";
import Projects from "./Projects";
import Approvals from "./Approvals";
import Contact from "./Contact";
import Footer from "./Footer";

import "./App.css";


// ==========================================
// WEBSITE SEO CONFIGURATION
// ==========================================

const seoData = {
  "/": {
    title:
      "LuminaIntern | Internship Opportunities, Career Growth & IT Solutions",
    description:
      "LuminaIntern Pvt. Ltd. helps students and freshers build successful careers through practical internship opportunities, real-world projects, skill development and professional IT solutions.",
    canonical: "https://luminaintern.in/",
  },

  "/internship": {
    title:
      "Internship Opportunities for Students & Freshers | LuminaIntern",
    description:
      "Explore internship opportunities at LuminaIntern. Gain practical experience, work on real-world projects and develop professional skills for your career.",
    canonical: "https://luminaintern.in/internship",
  },

  "/form": {
    title:
      "Internship Application Form | LuminaIntern",
    description:
      "Submit your internship application to LuminaIntern and take the next step towards practical learning and professional career development.",
    canonical: "https://luminaintern.in/form",
  },

  "/quote": {
    title:
      "Get a Project Quote | Web & Software Development | LuminaIntern",
    description:
      "Contact LuminaIntern for website development, custom software, mobile app development and IT solutions. Request a project quote today.",
    canonical: "https://luminaintern.in/quote",
  },
};


// ==========================================
// SEO COMPONENT
// ==========================================

function SEO({ path }) {
  const pageSEO = seoData[path] || seoData["/"];

  return (
    <Helmet>
      <title>{pageSEO.title}</title>

      <meta
        name="description"
        content={pageSEO.description}
      />

      <link
        rel="canonical"
        href={pageSEO.canonical}
      />

      <meta
        name="robots"
        content="index, follow, max-image-preview:large"
      />

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:site_name"
        content="LuminaIntern"
      />

      <meta
        property="og:title"
        content={pageSEO.title}
      />

      <meta
        property="og:description"
        content={pageSEO.description}
      />

      <meta
        property="og:url"
        content={pageSEO.canonical}
      />

      <meta
        property="og:image"
        content="https://luminaintern.in/image/logol.png"
      />

      <meta
        property="og:image:alt"
        content="LuminaIntern Official Logo"
      />

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={pageSEO.title}
      />

      <meta
        name="twitter:description"
        content={pageSEO.description}
      />

      <meta
        name="twitter:image"
        content="https://luminaintern.in/image/logol.png"
      />
    </Helmet>
  );
}


// ==========================================
// HERO SLIDER DATA
// ==========================================

const slides = [
  {
    subtitle: "WE SPECIALISE IN",
    title: "Website Development Services",
    desc: "Transform your online presence with modern, responsive, and SEO-friendly websites designed to grow your business.",
    img: "/image/web.png",
    button: "VIEW SERVICES",
    link: "/#service",
  },

  {
    subtitle: "WE BUILD SMART SOLUTIONS",
    title: "Custom Software Development",
    desc: "Empower your business with powerful, scalable, and customized software solutions designed to simplify operations and improve productivity.",
    img: "/image/software.png",
    button: "EXPLORE SOLUTIONS",
    link: "/#service",
  },

  {
    subtitle: "INNOVATION AT YOUR FINGERTIPS",
    title: "Mobile App Development",
    desc: "Turn your ideas into powerful mobile applications with seamless performance, intuitive design, and user-friendly experiences.",
    img: "/image/mobile.png",
    button: "EXPLORE APPS",
    link: "/#service",
  },

  {
    subtitle: "LEARN. BUILD. SUCCEED.",
    title: "Launch Your Career With Us",
    desc: "Gain practical industry experience, work on real-world projects, and develop the technical skills needed to build a successful career.",
    img: "/image/internship.png",
    button: "APPLY FOR INTERNSHIP",
    link: "/internship",
  },

  {
    subtitle: "YOUR TECHNOLOGY PARTNER",
    title: "Complete IT Solutions for Businesses",
    desc: "From innovative digital solutions to technology consulting, we help businesses transform ideas into impactful results.",
    img: "/image/it-solutions.png",
    button: "GET A QUOTE",
    link: "/quote",
  },
];


// ==========================================
// HOME PAGE
// ==========================================

function HomeContent() {
  const [index, setIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // AUTOMATIC SLIDER

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // SLIDER CONTROLS

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // CLOSE MOBILE MENU

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const currentSlide = slides[index];

  return (
    <div className="website">

      {/* TOP HEADER */}

      <div className="top-header">

        <Link
          to="/#home"
          className="top-brand"
          onClick={closeMenu}
        >
          <FaMapMarkerAlt className="location-icon" />

          <span>LuminaIntern Pvt Ltd</span>
        </Link>

        <div className="top-contact">

          <span>🕒 Mon - Sat : 10 AM - 6 PM</span>

          <a href="tel:+917070103462">
            📞 +91-7070103462
          </a>

        </div>

      </div>


      {/* NAVBAR */}

      <nav className="main-navbar">

        {/* LOGO */}

        <div className="navbar-logo">

          <Link to="/#home" onClick={closeMenu}>

            <img
              src="/image/logol.png"
              alt="LuminaIntern Pvt. Ltd. Official Logo"
              className="brand-logo"
              width="150"
              height="60"
            />

          </Link>

          <Link
            to="/#home"
            className="brand-name"
            onClick={closeMenu}
          >
            LuminaIntern
          </Link>

        </div>


        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>


        {/* NAVIGATION LINKS */}

        <ul
          id="main-navigation"
          className={`nav-links ${menuOpen ? "show-menu" : ""}`}
        >

          <li>
            <Link to="/#home" onClick={closeMenu}>
              HOME
            </Link>
          </li>

          <li>
            <Link to="/#about" onClick={closeMenu}>
              ABOUT US
            </Link>
          </li>

          <li>
            <Link to="/#service" onClick={closeMenu}>
              SERVICES
            </Link>
          </li>

          <li>
            <Link to="/#project" onClick={closeMenu}>
              PROJECTS
            </Link>
          </li>

          <li>
            <Link to="/#aproval" onClick={closeMenu}>
              CERTIFICATIONS
            </Link>
          </li>

          <li>
            <Link to="/internship" onClick={closeMenu}>
              APPLY FOR INTERNSHIP
            </Link>
          </li>

          <li>
            <Link to="/#contact" onClick={closeMenu}>
              CONTACT US
            </Link>
          </li>

          <li className="mobile-quote">
            <Link to="/quote" onClick={closeMenu}>
              Get a Quote Now
            </Link>
          </li>

        </ul>


        {/* DESKTOP QUOTE BUTTON */}

        <Link
          to="/quote"
          className="quote-button"
          onClick={closeMenu}
        >
          Get a Quote Now
        </Link>

      </nav>


      {/* HERO SLIDER */}

      <section
        id="home"
        className="hero-section"
        aria-label="LuminaIntern services and opportunities"
      >

        {/* BACKGROUND IMAGE */}

        <AnimatePresence mode="wait">

          <motion.div
            key={currentSlide.img}
            className="hero-background"
            style={{
              backgroundImage: `url('${currentSlide.img}')`,
            }}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />

        </AnimatePresence>


        {/* DARK OVERLAY */}

        <div className="hero-overlay"></div>


        {/* HERO CONTENT */}

        <div className="hero-content">

          <div className="hero-text">

            <AnimatePresence mode="wait">

              <motion.div
                key={index}
                initial={{ x: -60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 60, opacity: 0 }}
                transition={{ duration: 0.7 }}
              >

                <p className="hero-subtitle">
                  <u>{currentSlide.subtitle}</u>
                </p>

                {index === 0 ? (
                  <h1 className="hero-title">
                    {currentSlide.title}
                  </h1>
                ) : (
                  <h2 className="hero-title">
                    {currentSlide.title}
                  </h2>
                )}

                <p className="hero-description">
                  {currentSlide.desc}
                </p>


                {/* DYNAMIC BUTTON */}

                <Link
                  to={currentSlide.link}
                  className="hero-button"
                >
                  {currentSlide.button}
                </Link>

              </motion.div>

            </AnimatePresence>

          </div>

        </div>


        {/* PREVIOUS BUTTON */}

        <button
          type="button"
          onClick={prevSlide}
          className="slider-arrow slider-prev"
          aria-label="Previous slide"
        >
          &#10094;
        </button>


        {/* NEXT BUTTON */}

        <button
          type="button"
          onClick={nextSlide}
          className="slider-arrow slider-next"
          aria-label="Next slide"
        >
          &#10095;
        </button>


        {/* SLIDER INDICATORS */}

        <div className="slider-indicators">

          {slides.map((_, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={index === i ? "true" : undefined}
              className={`slider-dot ${
                index === i ? "active-dot" : ""
              }`}
            />
          ))}

        </div>

      </section>


      {/* ABOUT SECTION */}

      <div id="about">
        <About />
      </div>


      {/* SERVICES SECTION */}

      <div id="service">
        <Services />
      </div>


      {/* PROJECTS SECTION */}

      <div id="project">
        <Projects />
      </div>

    {/* Approval SECTION */}

      <div id="aproval">
        <Approvals />
      </div>

      {/* CONTACT SECTION */}

      <div id="contact">
        <Contact />
      </div>


      {/* FOOTER */}

      <Footer />

    </div>
  );
}


// ==========================================
// ROUTE SEO
// ==========================================

function RouteSEO() {
  const location = useLocation();

  return <SEO path={location.pathname} />;
}


// ==========================================
// SCROLL TO SECTION - FIXED
// ==========================================

function ScrollToSection() {
  const location = useLocation();

  useEffect(() => {
    let timer;

    // HOME PAGE NAVIGATION

    if (location.pathname === "/") {

      // HOME BUTTON: ALWAYS GO TO TOP

      if (location.hash === "#home") {
        timer = setTimeout(() => {
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth",
          });
        }, 300);
      }

      // OTHER SECTION NAVIGATION

      else if (location.hash) {
        const sectionId = location.hash.substring(1);

        timer = setTimeout(() => {
          const section = document.getElementById(sectionId);

          if (section) {
            section.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        }, 300);
      }

      // HOME PAGE WITHOUT HASH

      else {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth",
        });
      }
    }

    // OTHER PAGES: START FROM TOP

    else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };

  }, [location.pathname, location.hash]);

  return null;
}


// ==========================================
// MAIN APP
// ==========================================

function App() {
  return (
    <HelmetProvider>

      <BrowserRouter>

        <RouteSEO />

        <ScrollToSection />

        <Routes>

          <Route
            path="/"
            element={<HomeContent />}
          />

          <Route
            path="/internship"
            element={<InternshipPage />}
          />

          <Route
            path="/form"
            element={<FormPage />}
          />

          <Route
            path="/quote"
            element={<GetQuote />}
          />

        </Routes>

      </BrowserRouter>

    </HelmetProvider>
  );
}

export default App;
