import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import "./Internship.css";

// Internship Duration Data
const durations = [
  { weeks: 2 },
  { weeks: 4 },
  { weeks: 6, popular: true },
  { weeks: 8, popular: true },
  { weeks: 12 },
  { weeks: 16 },
  { weeks: 20 },
  { weeks: 24 },
];

// Internship Duration Card
const Card = ({ weeks, popular }) => {
  const navigate = useNavigate();

  return (
    <div className={`internship-card ${popular ? "popular-card" : ""}`}>
      {popular && <span className="popular-badge">MOST POPULAR</span>}

      <h3 className="duration-number">{weeks}</h3>

      <p className="duration-label">Weeks</p>

      <button
        type="button"
        onClick={() => navigate("/form")}
        className={`apply-button ${popular ? "popular-button" : ""}`}
        aria-label={`Apply for ${weeks} weeks internship`}
      >
        Apply Now →
      </button>
    </div>
  );
};

// MAIN INTERNSHIP PAGE
export default function InternshipPage() {
  const navigate = useNavigate();

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="internship-page">
      {/* SEO SETTINGS */}
      <Helmet>
        <title>Summer Internship Programs | 2 to 24 Weeks | LuminaIntern</title>

        <meta
          name="description"
          content="Apply for summer internship programs at LuminaIntern. Choose flexible internship durations from 2 to 24 weeks, gain practical experience and develop professional skills."
        />

        <meta
          name="keywords"
          content="summer internship, internship programs, internships for students, internships for freshers, online internship, internship duration, 2 weeks internship, 4 weeks internship, 6 weeks internship, 8 weeks internship, LuminaIntern"
        />

        <meta name="robots" content="index, follow, max-image-preview:large" />

        <link rel="canonical" href="https://luminaintern.in/internship" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />

        <meta property="og:site_name" content="LuminaIntern" />

        <meta
          property="og:title"
          content="Summer Internship Programs | LuminaIntern"
        />

        <meta
          property="og:description"
          content="Choose your internship duration and start your professional journey with LuminaIntern."
        />

        <meta property="og:url" content="https://luminaintern.in/internship" />

        <meta
          property="og:image"
          content="https://luminaintern.in/image/logol.png"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="Summer Internship Programs | LuminaIntern"
        />

        <meta
          name="twitter:description"
          content="Explore internship programs and choose your preferred duration with LuminaIntern."
        />

        <meta
          name="twitter:image"
          content="https://luminaintern.in/image/logol.png"
        />

        {/* Internship Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Summer Internship Programs",
            description:
              "Explore summer internship programs with flexible durations from 2 to 24 weeks at LuminaIntern.",
            url: "https://luminaintern.in/internship",
            isPartOf: {
              "@type": "WebSite",
              name: "LuminaIntern",
              url: "https://luminaintern.in/",
            },
            publisher: {
              "@type": "Organization",
              name: "LuminaIntern Pvt. Ltd.",
              url: "https://luminaintern.in/",
            },
          })}
        </script>
      </Helmet>

      <div className="internship-container">
        {/* HEADER */}
        <header className="internship-header">
          <span className="internship-started">🚀 Get Started</span>

          <h1>SUMMER INTERNSHIP</h1>

          <h2>Choose Your Duration</h2>

          <p>
            Select the internship duration that fits your goals and start
            building practical skills through real-world learning experiences.
          </p>
        </header>

        {/* DURATION CARDS */}
        <section
          className="internship-grid"
          aria-label="Available internship durations"
        >
          {durations.map((item) => (
            <Card key={item.weeks} {...item} />
          ))}

          {/* SPECIAL CARD */}
          <div className="internship-card special-card">
            <h3 className="special-title">Summer Internship</h3>

            <p className="special-duration">(May - Aug)</p>

            <button
              type="button"
              onClick={() => navigate("/form")}
              className="apply-button popular-button"
              aria-label="Apply for summer internship"
            >
              Apply Now →
            </button>
          </div>
        </section>

        {/* FOOTER BUTTONS */}
        <div className="internship-footer">
          <button
            type="button"
            onClick={() =>
              window.open(
                "https://t.me/luminaintern",
                "_blank",
                "noopener,noreferrer",
              )
            }
            className="whatsapp-group-button"
          >
            Join Telegram Group
          </button>

          <button
            type="button"
            onClick={() =>
              window.open(
                "https://wa.me/917070103462",
                "_blank",
                "noopener,noreferrer",
              )
            }
            className="whatsapp-chat-button"
          >
            Chat on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
