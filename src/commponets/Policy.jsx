import React from "react";
import { motion } from "framer-motion";
import {
  FaShippingFast,
  FaUndoAlt,
  FaLock,
  FaHeadset,
  FaStar,
} from "react-icons/fa";

const policies = [
  {
    id: 1,
    title: "Fast Shipping",
    description: "Get your products delivered quickly and securely worldwide.",
    icon: <FaShippingFast className="text-4xl text-pink-500" />,
    bg: "from-pink-100 to-pink-200",
  },
  {
    id: 2,
    title: "Easy Returns",
    description: "30-day hassle-free return and refund policy.",
    icon: <FaUndoAlt className="text-4xl text-blue-500" />,
    bg: "from-blue-100 to-blue-200",
  },
  {
    id: 3,
    title: "Secure Payment",
    description: "We use SSL encryption to keep your payments safe.",
    icon: <FaLock className="text-4xl text-green-500" />,
    bg: "from-green-100 to-green-200",
  },
  {
    id: 4,
    title: "24/7 Support",
    description: "Our support team is available anytime, anywhere.",
    icon: <FaHeadset className="text-4xl text-purple-500" />,
    bg: "from-purple-100 to-purple-200",
  },
  {
    id: 5,
    title: "Best Quality",
    description: "We provide only the highest quality products.",
    icon: <FaStar className="text-4xl text-yellow-500" />,
    bg: "from-yellow-100 to-yellow-200",
  },
];

const Policy = () => {
  return (
    <section className="py-12 px-4 md:px-12 bg-gradient-to-r from-white via-gray-50 to-white">
      <h2 className="text-3xl md:text-3xl font-bold text-center mb-10 text-gray-800">
        Our Policies
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 w-11/12 mx-auto">
        {policies.map((policy, index) => (
          <motion.div
            key={policy.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className={`p-6 rounded-2xl shadow-xl bg-gradient-to-br ${policy.bg} cursor-pointer hover:shadow-2xl hover:-translate-y-2 transition-all`}
          >
            <div className="flex justify-center mb-4">{policy.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 text-center mb-2">
              {policy.title}
            </h3>
            <p className="text-gray-600 text-center">{policy.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Policy;
