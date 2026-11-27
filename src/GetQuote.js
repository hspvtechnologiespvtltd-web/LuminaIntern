
import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "./GetQuote.css";

export default function GetQuote() {
  const [quoteData, setQuoteData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setQuoteData({
      ...quoteData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(quoteData);

    alert("Quote Request Submitted Successfully!");

    setQuoteData({
      name: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
      message: "",
    });
  };

  const pageTitle = "Get a Project Quote | LuminaIntern";
  const pageDescription =
    "Request a project quote from LuminaIntern. Tell us about your website development, app development, software development, SEO, or digital marketing requirements.";

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageTitle,
    description: pageDescription,
    url: "https://luminaintern.in/quote",
    isPartOf: {
      "@type": "WebSite",
      name: "LuminaIntern",
      url: "https://luminaintern.in/",
    },
    publisher: {
      "@type": "Organization",
      name: "LuminaIntern",
      url: "https://luminaintern.in/",
    },
  };

  return (
    <div className="quote-page">
      <Helmet>
        <title>{pageTitle}</title>

        <meta
          name="description"
          content={pageDescription}
        />

        <meta
          name="robots"
          content="noindex, follow"
        />

        <link
          rel="canonical"
          href="https://luminaintern.in/quote"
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
          content={pageTitle}
        />

        <meta
          property="og:description"
          content={pageDescription}
        />

        <meta
          property="og:url"
          content="https://luminaintern.in/quote"
        />

        <meta
          property="og:image"
          content="https://luminaintern.in/image/banner.jpg"
        />

        <meta
          property="og:image:alt"
          content="LuminaIntern project quotation request"
        />

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content={pageTitle}
        />

        <meta
          name="twitter:description"
          content={pageDescription}
        />

        <meta
          name="twitter:image"
          content="https://luminaintern.in/image/banner.jpg"
        />

        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      </Helmet>

      <div className="quote-container">
        {/* HEADER */}
        <div className="quote-header">
          <img
            src="/image/banner.jpg"
            alt="LuminaIntern project quote and IT services banner"
            className="quote-banner"
            loading="eager"
          />

          <h1>Get A Quote</h1>

          <p>
            Tell us about your project requirements
            and get in touch with the LuminaIntern team.
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="quote-form"
        >
          {/* FULL NAME */}
          <div className="quote-field">
            <label htmlFor="quote-name">
              Full Name
            </label>

            <input
              id="quote-name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={quoteData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          {/* EMAIL */}
          <div className="quote-field">
            <label htmlFor="quote-email">
              Email Address
            </label>

            <input
              id="quote-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={quoteData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          {/* PHONE */}
          <div className="quote-field">
            <label htmlFor="quote-phone">
              Phone Number
            </label>

            <input
              id="quote-phone"
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={quoteData.phone}
              onChange={handleChange}
              autoComplete="tel"
            />
          </div>

          {/* SERVICE */}
          <div className="quote-field">
            <label htmlFor="quote-service">
              Select Service
            </label>

            <select
              id="quote-service"
              name="service"
              value={quoteData.service}
              onChange={handleChange}
            >
              <option value="">Choose Service</option>
              <option>Website Development</option>
              <option>App Development</option>
              <option>Software Development</option>
              <option>SEO Optimization</option>
              <option>Digital Marketing</option>
              <option>Graphic Designing</option>
            </select>
          </div>

          {/* BUDGET */}
          <div className="quote-field">
            <label htmlFor="quote-budget">
              Project Budget
            </label>

            <select
              id="quote-budget"
              name="budget"
              value={quoteData.budget}
              onChange={handleChange}
            >
              <option value="">Select Budget</option>
              <option>₹5,000 - ₹10,000</option>
              <option>₹10,000 - ₹25,000</option>
              <option>₹25,000 - ₹50,000</option>
              <option>₹50,000 - ₹1,00,000</option>
              <option>₹1,00,000+</option>
            </select>
          </div>

          {/* PROJECT DETAILS */}
          <div className="quote-field">
            <label htmlFor="quote-message">
              Project Details
            </label>

            <textarea
              id="quote-message"
              rows="5"
              name="message"
              placeholder="Describe your project..."
              value={quoteData.message}
              onChange={handleChange}
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="quote-submit"
          >
            Submit Quote Request
          </button>
        </form>
      </div>
    </div>
  );
}
