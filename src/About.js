import { FaGlobe, FaBullhorn } from "react-icons/fa";

export default function About() {
  return (
    <section className="bg-gray-50 py-16 px-6 md:px-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* ================= LEFT SIDE ================= */}
        <div className="relative flex justify-center scroll-mt-40 " id="about">
          {/* Main Card */}
          <div className="bg-gradient-to-br from-blue-300 to-white-200  w-full md:w-[500px] h-[450px] p-10 md:p-20 rounded-2xl shadow-xl">
            <div className="bg-purple-100 rounded-xl p-5 shadow-lg justify-center text-center w-[300px] h-[250px]">
              <img
                src="/image/com.jpg"
                alt="Lumina IT Solutions"
                className="w-full max-w-[250px] h-auto mx-auto drop-shadow-xl"
              />

              <h2 className="text-lg font-extrabold text-blue-500 mt-6">
                Digital Growth
              </h2>
            </div>
          </div>

          {/* Floating Tags */}
          {/* Floating Tags */}
          <div className="absolute top-8 left-24 bg-orange-500 text-white px-4 py-2 rounded-full shadow-md animate-bounce">
            Web Design
          </div>
          <div className="absolute bottom-10 left-24 bg-blue-500 text-white px-4 py-2 rounded-full shadow-md animate-bounce">
            Email Campaigns
          </div>
          <div className="absolute top-10 right-14 bg-green-500 text-white px-4 py-2 rounded-full shadow-md animate-bounce">
            Automation
          </div>
          <div className="absolute bottom-24  right-14 bg-blue-300 text-white px-4 py-2 rounded-full shadow-md animate-bounce">
            Ads
          </div>
          <div className="absolute bottom-5 right-14 bg-red-500 text-white px-4 py-2 rounded-full shadow-md animate-bounce">
            Adwords
          </div>
          <div className="absolute top-28 left-24  bg-purple-500 text-white px-4 py-2 rounded-full shadow-md animate-bounce">
            SEO
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div>
          {/* Heading */}
          <p className="text-blue-500 w-1/2 font-semibold mb-2">
            — About Company —
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight mb-4">
            <span className="text-blue-600">
              Lumina IT Solutions <br />
              Private Limited
            </span>
          </h1>

          {/* Description */}
          <p className="text-gray-600 mb-6">
            LuminaIntern Private Limited is a technology-driven company
            dedicated to providing innovative IT solutions, website development,
            digital services, and professional internship opportunities.
            <br />
            We specialize in creating modern, responsive, and SEO-friendly
            websites that help businesses establish a strong digital presence
            and grow in the competitive online marketplace. Our services include
            Website Development, Web Designing, Software Development, Digital
            Solutions, IT Consulting, and Technology Services. We also focus on
            nurturing young talent by providing practical internship programs,
            industry-oriented training, and opportunities to develop real-world
            technical skills.
            <br />
            At LuminaIntern, we believe in innovation, creativity, quality, and
            continuous learning. Our mission is to empower businesses with smart
            technology solutions while helping aspiring professionals build
            successful careers in the IT industry.
            <br />
            <b>LuminaIntern Private Limited</b> – Innovate, Develop, Learn &
            Grow.
          </p>

          {/* Features */}
          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition duration-300">
              <FaGlobe className="text-blue-500 text-xl" />
              <div>
                <h3 className="font-semibold">Global Services</h3>
                <p className="text-sm text-gray-500">
                  We provide solutions worldwide
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition duration-300">
              <FaBullhorn className="text-blue-500 text-xl" />
              <div>
                <h3 className="font-semibold">Marketing Strategy</h3>
                <p className="text-sm text-gray-500">
                  Result-driven digital campaigns
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
