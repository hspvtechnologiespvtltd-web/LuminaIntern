import React, { useState } from "react";

export default function GetQuote() {

  const [quoteData, setQuoteData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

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

    // Reset Form
    setQuoteData({
      name: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-2xl">

        {/* Header */}
        <div className="text-center mb-8">

          <img
            src="/image/banner.jpg"
            alt="Quote Banner"
            className="w-full h-52 object-cover rounded-2xl mb-6"
          />

          <h1 className="text-4xl font-bold text-red-500">
            Get A Quote
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Tell us about your project requirements
          </p>

        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Full Name */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={quoteData.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={quoteData.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={quoteData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Service */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Select Service
            </label>

            <select
              name="service"
              value={quoteData.service}
              onChange={handleChange}
              className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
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

          {/* Budget */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Project Budget
            </label>

            <select
              name="budget"
              value={quoteData.budget}
              onChange={handleChange}
              className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="">Select Budget</option>
              <option>₹5,000 - ₹10,000</option>
              <option>₹10,000 - ₹25,000</option>
              <option>₹25,000 - ₹50,000</option>
              <option>₹50,000 - ₹1,00,000</option>
              <option>₹1,00,000+</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Project Details
            </label>

            <textarea
              rows="5"
              name="message"
              placeholder="Describe your project..."
              value={quoteData.message}
              onChange={handleChange}
              className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-xl font-bold text-lg transition duration-300 shadow-lg"
          >
            Submit Quote Request
          </button>

        </form>

      </div>

    </div>
  );
}