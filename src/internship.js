import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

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

const Card = ({ weeks, popular }) => {
  const navigate = useNavigate();

  return (
    <div
      className={`relative border rounded-2xl p-6 text-center shadow-sm transition 
      ${popular ? "border-blue-500" : "border-gray-200"}`}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs px-3 py-1 rounded-full">
          MOST POPULAR
        </span>
      )}

      <h2 className="text-3xl font-bold text-blue-500">{weeks}</h2>

      <p className="text-gray-500 mb-4">Weeks</p>

      <button
        onClick={() => navigate("/form")}
        className={`w-full py-2 rounded-lg font-medium transition 
        ${
          popular
            ? "bg-blue-500 text-white hover:bg-blue-600"
            : "bg-gray-900 text-white hover:bg-gray-800"
        }`}
      >
        Apply Now →
      </button>
    </div>
  );
};

export default function InternshipPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-blue-500 font-medium">🚀 Get Started</span>

          <h1 className="text-4xl font-bold text-blue-500 mt-2">
            SUMMER INTERNSHIP
          </h1>

          <h2 className="text-2xl font-semibold mt-2">Choose Your Duration</h2>

          <p className="text-gray-500 mt-2">
            Select the internship duration that fits your goals.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {durations.map((item, index) => (
            <Card key={index} {...item} />
          ))}

          {/* Special Card */}
          <div className="border rounded-2xl p-6 text-center">
            <h2 className="text-xl font-bold text-blue-500">
              Summer Internship
            </h2>

            <p className="text-gray-500 mb-4">(May - Aug)</p>

            <button
              onClick={() => navigate("/form")}
              className="bg-blue-500 text-white w-full py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Apply Now →
            </button>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <button
            onClick={() =>
              window.open(
                "https://chat.whatsapp.com/L6vFcQpGLYG4VHXZAVP54c?mode=gi_t",
                "_blank",
              )
            }
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Join Internship Group
          </button>

          <button
            onClick={() =>
              window.open("https://wa.me/message/6M5P3R65AQZ4H1", "_blank")
            }
            className="border border-blue-500 text-blue-500 px-6 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition"
          >
            Chat on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
