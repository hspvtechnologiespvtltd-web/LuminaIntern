import {
  FaWhatsapp,
  FaTelegramPlane,
  FaInstagram,
  FaLinkedinIn,
  FaArrowUp,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaHome } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-300 pt-16 pb-6 px-6 md:px-20 relative">
      {/* 🔝 TOP SECTION */}
      <div className="grid md:grid-cols-4 gap-10 mb-10">
        {/* Company */}
        <div>
          <h2 className="text-white text-xl font-bold mb-1">COMPANY</h2>
          <div className="flex items-center gap-1">
            <div className="bg-blue-500 p-3 rounded-full">
              <FaMapMarkerAlt />
            </div>

            <p className="line-through text-sm md:text-base">
              Patna | Delhi | Hyderabad | Mumbai
            </p>
          </div>

          <h2 className="text-white text-xl font-bold mb-1">Work Mode</h2>

          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-3 rounded-full">
              <FaHome />
            </div>

            <p className="line-through text-sm md:text-base">
              WFH till Aug 2025
            </p>
          </div>

          <p className="mt-4 text-sm">
            <span className="font-semibold">Phone:</span> +91 7070103462
          </p>
          <p className="text-sm">
            <span className="font-semibold">Email:</span> inf@luminaintern.in
          </p>
        </div>

        {/* Useful Links */}
        <div>
          <h2 className="text-white text-xl font-bold mb-4">Useful Links</h2>
          <ul className="space-y-2 text-sm">
            {[
              { name: "Home", type: "anchor", link: "#home" },
              { name: "About us", type: "anchor", link: "#about" },
              { name: "Services", type: "anchor", link: "#service" },
              { name: "Terms & Conditions", type: "anchor", link: "#terms" },
              {
                name: "Internship Program",
                type: "route",
                link: "/internship",
              },
              { name: "Privacy Policy", type: "anchor", link: "#privacy" },
            ].map((item, i) => (
              <li
                key={i}
                className="hover:text-blue-400 cursor-pointer flex items-center gap-2"
              >
                <span className="text-blue-400">›</span>

                {item.type === "route" ? (
                  <Link to={item.link}>{item.name}</Link>
                ) : (
                  <a href={item.link}>{item.name}</a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-white text-xl font-bold mb-4">Our Services</h2>
          <ul className="space-y-2 text-sm">
            {[
              "Internet of Things",
              "Automation AI/ML",
              "Software Development",
              "Cloud",
              "Graphic Design",
            ].map((item, i) => (
              <li
                key={i}
                className="hover:text-blue-400 cursor-pointer flex items-center gap-2"
              >
                <span className="text-blue-400">›</span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Internship */}
        <div>
          <h2 className="text-white text-xl font-bold mb-4">
            Join Our Internship Program
          </h2>
          <p className="text-sm mb-4">
            Join internship program and get certified by CodeClause.
          </p>

          <button
            className="border border-blue-400 px-4 py-2 text-blue-400 hover:bg-blue-400 hover:text-black transition"
            onClick={() => window.open("https://t.me/luminaintern", "_blank")}
          >
            Join Program
          </button>

          <p className="mt-4 text-blue-400 text-sm cursor-pointer">
            Refund Policy
          </p>
        </div>
      </div>

      {/* 🔻 BOTTOM BAR */}
      <div className="border-t border-gray-700 pt-4 flex flex-col md:flex-row justify-between items-center text-sm">
        <p className="mb-3 md:mb-0">
          © Copyright{" "}
          <span className="text-blue-200 font-semibold">
            2024 LuminaIntern Pvt Ltd
          </span>
          . All Rights Reserved
          <br />
        </p>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a
            href="https://wa.me/917070103462"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 p-3 rounded hover:bg-blue-400 hover:text-black cursor-pointer"
            aria-label="Chat with us on WhatsApp"
          >
            <FaWhatsapp />
          </a>
          <a
            href="https://t.me/luminaintern"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 p-3 rounded hover:bg-blue-400 hover:text-black cursor-pointer"
            aria-label="Join LuminaIntern on Telegram"
          >
            <FaTelegramPlane />
          </a>
          <a
            href="https://www.instagram.com/lumina.intern_99?evlk=MW1mbTZhdmZ6cjZrMA%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 p-3 rounded hover:bg-blue-400 hover:text-black cursor-pointer"
            aria-label="Visit our Instagram"
          >
            <FaInstagram />
          </a>
          <div className="bg-gray-800 p-3 rounded hover:bg-blue-400 hover:text-black cursor-pointer">
            <FaLinkedinIn />
          </div>
        </div>
      </div>

      {/* 🔝 Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 bg-blue-400 p-3 rounded-md text-black shadow-lg hover:bg-blue-500"
      >
        <FaArrowUp />
      </button>
    </footer>
  );
}
