import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="bg-gray-100 py-16 px-6 md:px-20 scroll-mt-28" id="contact">
      <p className="text-blue-500 font-semibold text-center mb-12">— Contact Here —</p>
      {/* 🔝 Top Info Cards */}
      <div className="bg-white rounded-xl shadow-md p-6 grid md:grid-cols-3 gap-6 mb-10">
        
        {/* Location */}
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 text-blue-500 p-4 rounded-full text-xl">
            <FaMapMarkerAlt />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Location:</h3>
            <p className="text-gray-600 text-sm">
              Unit 29 , Mayur Nagar,Royal Palms <br />
               Goregaon East, Mumbai Maharastra
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 text-blue-500 p-4 rounded-full text-xl">
            <FaEnvelope />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Email:</h3>
            <p className="text-gray-600 text-sm">
              info@luminaintern.com <br />
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 text-blue-500 p-4 rounded-full text-xl">
            <FaPhone />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Call:</h3>
            <p className="text-gray-600 text-sm">
              +91 9304094715
            </p>
          </div>
        </div>
      </div>

      {/* 📩 Contact Form */}
      <div className="bg-white rounded-xl shadow-md p-8">
        
        <form className="space-y-6">
          
          {/* Name + Email */}
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Subject */}
          <input
            type="text"
            placeholder="Subject"
            className="border p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Message */}
          <textarea
            rows="4"
            placeholder="Message"
            className="border p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>

          {/* Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-400 text-white px-8 py-3 rounded-md hover:bg-blue-500 transition"
            >
              Send Message
            </button>
          </div>

        </form>
      </div>
    </section>
  );
}