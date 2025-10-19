import React from "react";
import { motion } from "framer-motion";

const Newsletter = () => {
  return (
    <section className="relative py-16 px-6 bg-gradient-to-r from-pink-100 via-white to-blue-100 overflow-hidden">
      {/* Background animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 bg-gradient-to-br from-pink-300 via-purple-300 to-blue-400 blur-3xl"
      ></motion.div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Title */}
        <motion.h2
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
        >
          Join Our Newsletter
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-600 mb-8 text-lg"
        >
          Subscribe now and get exclusive offers, updates, and the latest
          fashion trends delivered to your inbox.
        </motion.p>

        {/* Form */}
        <motion.form
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="px-5 py-3 w-full sm:w-2/3 rounded-full shadow-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-blue-500 text-white font-semibold rounded-full shadow-lg hover:shadow-2xl transition-all"
          >
            Subscribe
          </motion.button>
        </motion.form>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-gray-500 text-sm mt-5"
        >
          We respect your privacy. Unsubscribe anytime.
        </motion.p>
      </div>
    </section>
  );
};

export default Newsletter;
