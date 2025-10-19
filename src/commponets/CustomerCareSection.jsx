import React from "react";
import { motion } from "framer-motion";
import { FaHeadset, FaFileContract, FaMobileAlt, FaApple, FaAndroid, FaShoppingBag } from "react-icons/fa";

const customerLinks = [
  {
    title: "Customer Care",
    links: [
      "Help Center",
      "How to Buy",
      "Returns & Refunds",
      "Contact Us",
      "Terms & Conditions",
      "CCMS - Central Complain Management System",
    ],
    icon: <FaHeadset className="text-3xl text-pink-500 mb-2" />,
  },
  {
    title: "About Us",
    links: [
      "About FashionStore",
      "Digital Payments",
      "Fashion Card",
      "Blog",
      "Privacy Policy",
      "Fashion Cares",
    ],
    icon: <FaFileContract className="text-3xl text-purple-500 mb-2" />,
  },
  {
    title: "Shop & Services",
    links: [
      "Fashion Mart",
      "App",
      "Exclusives",
      "Donate",
      "Fashion University",
      "Sell on FashionStore",
      "Code of Conduct",
      "Affiliate Program",
    ],
    icon: <FaShoppingBag className="text-3xl text-green-500 mb-2" />,
  },
  {
    title: "Download App",
    links: [
      "Happy Shopping",
      "Apple App Download",
      "Android App Download",
      "Huawei App Download",
    ],
    icon: <FaMobileAlt className="text-3xl text-blue-500 mb-2" />,
  },
];

const CustomerCareSection = () => {
  return (
    <section className="bg-gradient-to-r from-white to-pink-50 dark:from-gray-900 dark:to-gray-800 py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-gray-100">
        Customer Care & Info
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
        {customerLinks.map((section, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="  p-6 rounded-2xl  flex flex-col items-start text-left  transition"
          >
            {section.icon}
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
              {section.title}
            </h3>
            <ul className="space-y-2">
              {section.links.map((link, idx) => (
                <li
                  key={idx}
                  className="text-gray-600 dark:text-gray-200 hover:text-pink-500 cursor-pointer transition"
                >
                  {link}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        {/* App Download Icons */}
      <div className="mt-12 flex justify-center gap-6 flex-wrap">
        <motion.a
          whileHover={{ scale: 1.1 }}
          href="#"
          className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-lg shadow hover:shadow-lg transition"
        >
          <FaApple /> Apple App
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.1 }}
          href="#"
          className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:shadow-lg transition"
        >
          <FaAndroid /> Android App
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.1 }}
          href="#"
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:shadow-lg transition"
        >
          <FaMobileAlt /> Huawei App
        </motion.a>
      </div>
      </div>

     
    </section>
  );
};

export default CustomerCareSection;
