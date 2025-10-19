import React from "react";
import { motion } from "framer-motion";
import {
  FaShippingFast,
  FaHandshake,
  FaShieldAlt,
  FaSmileBeam,
  FaTshirt,
  FaLeaf,
  FaUsers,
  FaGlobe,
} from "react-icons/fa";

const About = () => {
  return (
    <div className="bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100">
      {/* HERO SECTION */}
      <section className="text-center py-12 px-4">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-4"
        >
          Welcome to <span className="text-blue-600">Tendora Fashion</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300"
        >
          Tendora isn’t just a fashion brand — it’s a lifestyle. We believe
          fashion is more than clothing; it’s a way to express your identity,
          confidence, and creativity. Our mission is to inspire people to
          celebrate their unique style through high-quality and thoughtfully
          designed fashion.
        </motion.p>
      </section>

      {/* BRAND STORY */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <motion.img
          src="https://i.ibb.co/1qsb4Vp/fashion-banner.jpg"
          alt="About Tendora"
          className="w-full h-80 object-cover rounded-lg shadow-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        />
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">Our Story</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            Tendora was born from a simple idea — to make fashion accessible,
            sustainable, and beautiful for everyone. What began as a small local
            collection quickly grew into a trusted online destination for
            high-quality clothing and accessories.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            We are inspired by people from all walks of life. Whether it’s a
            minimal look, vibrant streetwear, or elegant traditional styles,
            Tendora embraces diversity and inclusivity. Our collections are
            carefully designed to make every customer feel seen and valued.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Today, Tendora proudly serves thousands of happy customers around
            the world — and our journey has only just begun.
          </p>
        </motion.div>
      </section>

      {/* MISSION - VISION - VALUES */}
      <section className="bg-blue-50 dark:bg-gray-700 py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            {
              icon: <FaTshirt size={40} />,
              title: "Our Mission",
              text: "To make fashion stylish, affordable, and sustainable for everyone, while empowering individuality.",
            },
            {
              icon: <FaHandshake size={40} />,
              title: "Our Vision",
              text: "To be the most loved and trusted global fashion brand that celebrates diversity and personal style.",
            },
            {
              icon: <FaShieldAlt size={40} />,
              title: "Our Values",
              text: "Trust. Quality. Sustainability. Inclusivity. Innovation.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition"
            >
              <div className="text-blue-600 mb-3 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SUSTAINABILITY & QUALITY */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">
            Sustainable & Ethical Fashion
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            At Tendora, we’re committed to creating fashion that’s not only
            beautiful but also responsible. We partner with ethical
            manufacturers, use eco-friendly packaging, and continuously work on
            reducing our carbon footprint.
          </p>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Every product you purchase supports our mission to build a greener
            future. We believe in quality over quantity, and timeless designs
            that last longer — helping you look good while doing good.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            Your choices matter. Together, we can create a positive impact on
            the planet.
          </p>
        </motion.div>
        <motion.img
          src="https://i.ibb.co/YRGDK7z/sustainable-fashion.jpg"
          alt="Sustainable Fashion"
          className="w-full h-80 object-cover rounded-lg shadow-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        />
      </section>

      {/* TRUST & FEATURES */}
      <section className="max-w-6xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-semibold mb-8 text-blue-600">
          Why Shop With Us
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              icon: <FaShippingFast size={35} />,
              title: "Fast Delivery",
              text: "Quick, reliable shipping at your doorstep.",
            },
            {
              icon: <FaSmileBeam size={35} />,
              title: "Customer Happiness",
              text: "Our support team is here 24/7.",
            },
            {
              icon: <FaShieldAlt size={35} />,
              title: "Secure Payment",
              text: "Your data & transactions are fully protected.",
            },
            {
              icon: <FaHandshake size={35} />,
              title: "Trusted Brand",
              text: "Thousands of happy customers worldwide.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-2xl transition"
            >
              <div className="text-blue-600 mb-3 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="bg-blue-50 dark:bg-gray-700 py-12">
        <h2 className="text-2xl font-semibold mb-8 text-center text-blue-600">
          Meet Our Team
        </h2>
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              img: "https://i.ibb.co/9pCPFRX/founder.jpg",
              name: "Ariana Khan",
              role: "Founder & Creative Director",
            },
            {
              img: "https://i.ibb.co/h1MZ2zH/team2.jpg",
              name: "Rahul Sen",
              role: "Head of Operations",
            },
            {
              img: "https://i.ibb.co/RhYgT3b/team3.jpg",
              name: "Sophia Lee",
              role: "Marketing Lead",
            },
          ].map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition text-center"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-12 bg-gradient-to-r from-blue-600 to-blue-400 text-white">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-2xl font-semibold mb-4"
        >
          Join the Tendora Family Today ✨
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-6 text-lg max-w-2xl mx-auto"
        >
          Be part of a movement that blends style, sustainability, and
          self-expression. Tendora isn’t just a brand — it’s a community of
          dreamers, creators, and changemakers.
        </motion.p>
        <a
          href="/shop"
          className="inline-block bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          Start Shopping
        </a>
      </section>
    </div>
  );
};

export default About;
