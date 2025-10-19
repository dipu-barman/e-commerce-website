import React from "react";
import { motion } from "framer-motion";
import { FaTshirt, FaShoePrints, FaShoppingBag, FaClock, FaGlasses } from "react-icons/fa";

const categories = [
  { id: 1, name: "Clothing", icon: <FaTshirt />, color: "from-pink-400 to-red-400" },
  { id: 2, name: "Shoes", icon: <FaShoePrints />, color: "from-blue-400 to-indigo-400" },
  { id: 3, name: "Bags", icon: <FaShoppingBag />, color: "from-yellow-400 to-orange-400" },
  { id: 4, name: "Watches", icon: <FaClock />, color: "from-green-400 to-teal-400" },
  { id: 5, name: "Sunglasses", icon: <FaGlasses />, color: "from-purple-400 to-pink-400" },
];

const FeaturedCategories = () => {
  return (
    <section className="py-12 px-6 md:px-16 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800 dark:text-gray-200">
        FEATURED CATEGORIES
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {categories.map((cat) => (
          <motion.div
            key={cat.id}
            whileHover={{ scale: 1.1, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl shadow-md bg-gradient-to-r ${cat.color} text-white cursor-pointer`}
          >
            <div className="text-4xl mb-3">{cat.icon}</div>
            <h3 className="text-lg font-semibold">{cat.name}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCategories;
