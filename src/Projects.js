import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",
      desc: "A complete online shopping platform with payment integration and admin dashboard.",
      img: "/image/E-com.jpg",
    },
    {
      title: "Business Portfolio",
      desc: "Modern responsive website for showcasing company services and projects.",
      img: "/image/B-port.jpg",
    },
    {
      title: "Digital Marketing Campaign",
      desc: "SEO + Ads strategy that increased traffic and conversions by 200%.",
      img: "/image/D-mark.jpg",
    },
    {
      title: "Mobile App UI",
      desc: "User-friendly mobile app interface designed for better engagement.",
      img: "/image/M-app.jpg",
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-30 md:px-20 scroll-mt-28" id="project">
      
      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-blue-500 font-semibold">— Our Projects —</p>
        <h2 className="text-4xl font-extrabold text-gray-800">
          Our Recent Work
        </h2>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {projects.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="group bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition duration-500"
          >
            
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-[200px] object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-500">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm">
                {item.desc}
              </p>

              {/* Animated Line */}
              <div className="mt-4 h-1 w-0 bg-blue-500 group-hover:w-full transition-all duration-500"></div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}