import { FaCode, FaSearch, FaBullhorn, FaMobileAlt, FaDatabase, FaCloud, FaRobot, FaNetworkWired } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      icon: <FaCode />,
      title: "Web Development",
      desc: "We build fast, scalable and responsive websites for your business.",
    },
    {
      icon: <FaSearch />,
      title: "SEO Optimization",
      desc: "Rank higher on Google and drive organic traffic.",
    },
    {
      icon: <FaBullhorn />,
      title: "Digital Marketing",
      desc: "Boost your brand with targeted campaigns.",
    },
    {
      icon: <FaMobileAlt />,
      title: "App Development",
      desc: "Modern apps for Android and iOS platforms.",
    },
    {
      icon: <FaDatabase />,
      title: "Data & Analytics",
      desc: "Transform decision-making with data-driven insights and analytics solutions.",
    },
    {
      icon: <FaRobot />,
      title: "Automation AI/ML",
      desc: "Improve efficiency and customer experience with intelligent automation solutions.",
    },
    {
      icon: <FaNetworkWired />,
      title: "Internet of Things (IoT)",
      desc: "Connect, monitor, and manage devices securely with IoT solutions.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Solutions",
      desc: "Leverage cloud platforms to scale, innovate, and drive business growth.",
    },
  ];

  return (
    <section className="bg-white py-16 px-6 md:px-20  scroll-mt-28" id="service">
      <div className="text-center mb-12">
        <p className="text-blue-500 font-semibold">— Our Services —</p>
        <h2 className="text-4xl font-extrabold text-gray-800">
          What We Offer
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="group bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-3 transition"
          >
            <div className="text-4xl text-blue-500 mb-4 group-hover:rotate-12 transition">
              {item.icon}
            </div>

            <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-500">
              {item.title}
            </h3>

            <p className="text-gray-600 text-sm">{item.desc}</p>

            <div className="mt-4 h-1 w-0 bg-blue-500 group-hover:w-full transition-all duration-500"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}