
import React, { useState, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import { FaMapMarkerAlt } from "react-icons/fa";

import InternshipPage from "./internship";
import FormPage from "./FormPage";
import GetQuote from "./GetQuote";

import About from "./About";
import Services from "./Services";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";


function HomeContent() {

  // Hero Slider Data
  const slides = [
    {
      subtitle: "WE SPECIALISE IN",
      title: "Website Development Services",
      desc: "Transform your online presence with modern, responsive, and SEO-friendly websites designed to grow your business.",
      img: "/image/web.png",
      button: "VIEW SERVICES",
      link: "#service",
    },
    {
      subtitle: "WE BUILD SMART SOLUTIONS",
      title: "Custom Software Development",
      desc: "Empower your business with powerful, scalable, and customized software solutions designed to simplify operations and improve productivity.",
      img: "/image/software.png",
      button: "EXPLORE SOLUTIONS",
      link: "#service",
    },
    {
      subtitle: "INNOVATION AT YOUR FINGERTIPS",
      title: "Mobile App Development",
      desc: "Turn your ideas into powerful mobile applications with seamless performance, intuitive design, and user-friendly experiences.",
      img: "/image/mobile.png",
      button: "EXPLORE APPS",
      link: "#service",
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

  // Slider State
  const [index, setIndex] = useState(0);

  // Automatic Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  // Next Slide
  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  // Previous Slide
  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlide = slides[index];

  return (
    <div>

      {/* Top Header */}
      <div
        id="home"
        className="fixed top-0 left-0 w-full z-50 bg-black text-white text-sm flex justify-between items-center px-10 py-2"
      >

        <a href="#home">
          <div className="flex items-center gap-2 text-blue-300">
            <FaMapMarkerAlt className="text-lg animate-bounce text-blue-400" />
            <span>LuminaIntern Pvt Ltd</span>
          </div>
        </a>

        <div className="flex gap-6">
          <span>🕒 Mon - Sat : 10 AM - 6 PM</span>
          <span>📞 +91-9304094715</span>
        </div>

      </div>


      {/* Navbar */}
      <nav className="fixed top-[28px] left-0 w-full bg-blue-300 text-white flex items-center justify-between px-10 py-4 shadow-md z-50">

        {/* Logo */}
        <div className="flex items-center gap-3">

          <a href="#home">
            <img
              src="/image/logol.png"
              alt="LuminaIntern Logo"
              className="w-14 h-14 rounded-full object-cover border-2 border-red-500"
            />
          </a>

          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-900 via-white to-red-500 bg-clip-text text-transparent">
            LuminaIntern
          </h1>

        </div>


        {/* Navigation Links */}
        <ul className="hidden md:flex gap-5 font-semibold">

          <li>
            <a href="#home">HOME</a>
          </li>

          <li>
            <a href="#about">ABOUT US</a>
          </li>

          <li>
            <a href="#service">SERVICES</a>
          </li>

          <li>
            <a href="#project">PROJECTS</a>
          </li>

          <li>
            <Link to="/internship">
              APPLY FOR INTERNSHIP
            </Link>
          </li>

          <li>
            <a href="#contact">CONTACT US</a>
          </li>

        </ul>


        {/* Quote Button */}
        <Link
          to="/quote"
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 font-semibold rounded-md shadow-md transition duration-300 hidden md:inline-block"
        >
          Get a Quote Now
        </Link>

      </nav>


      {/* Hero Slider Section */}
      <div className="relative h-[110vh] min-h-[650px] overflow-hidden text-purple-200">

        {/* Background Image Animation */}
        <AnimatePresence mode="wait">

          <motion.div
            key={currentSlide.img}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${currentSlide.img}')`,
            }}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />

        </AnimatePresence>


        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>


        {/* Hero Content */}
        <div className="relative z-10 flex items-center h-full px-10 md:px-20">

          <div className="max-w-xl">

            <AnimatePresence mode="wait">

              <motion.div
                key={index}
                initial={{ x: -80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 80, opacity: 0 }}
                transition={{ duration: 0.7 }}
              >

                <p className="text-blue-300 mb-4 text-lg font-semibold">
                  <u>{currentSlide.subtitle}</u>
                </p>


                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-purple-200">
                  {currentSlide.title}
                </h1>


                <p className="text-b;ue-100 text-lg mb-8 leading-relaxed">
                  {currentSlide.desc}
                </p>


                {/* Dynamic Button */}
                {currentSlide.link.startsWith("#") ? (

                  <a
                    href={currentSlide.link}
                    className="inline-block bg-blue-600 hover:bg-teal-700 text-white px-8 py-4 transition duration-300 rounded-full font-semibold shadow-lg"
                  >
                    {currentSlide.button}
                  </a>

                ) : (

                  <Link
                    to={currentSlide.link}
                    className="inline-block bg-blue-600 hover:bg-teal-700 text-white px-8 py-4 transition duration-300 rounded-full font-semibold shadow-lg"
                  >
                    {currentSlide.button}
                  </Link>

                )}

              </motion.div>

            </AnimatePresence>

          </div>

        </div>


        {/* Previous Button */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-5 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-blue-600 text-white w-12 h-12 rounded-full text-2xl transition"
        >
          &#10094;
        </button>


        {/* Next Button */}
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-5 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-blue-600 text-white w-12 h-12 rounded-full text-2xl transition"
        >
          &#10095;
        </button>


        {/* Slider Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">

          {slides.map((slide, i) => (

            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === i
                  ? "bg-blue-500 w-10"
                  : "bg-white/60 w-3"
              }`}
            />

          ))}

        </div>

      </div>


      {/* Website Sections */}
      <About />

      <Services />

      <Projects />

      <Contact />

      <Footer />

    </div>
  );
}


// Main App
function App() {

  return (

    <BrowserRouter>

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

  );
}

export default App;
