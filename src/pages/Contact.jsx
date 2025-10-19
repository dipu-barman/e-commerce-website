import React from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaClock,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
  FaHeadset,
  FaBuilding,
  FaRegQuestionCircle,
} from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100">
      {/* HEADER */}
      <section className="text-center py-12 px-4">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-4"
        >
          Contact <span className="text-blue-600">Tendora Fashion</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300"
        >
          Have questions about your order, our products, or partnership
          opportunities? We’d love to hear from you. Our support team is always
          ready to help you with your shopping journey.
        </motion.p>
      </section>

      {/* CONTACT SECTION */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 space-y-4"
        >
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">
            Send Us a Message
          </h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="input input-bordered w-full bg-gray-100 dark:bg-gray-700"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                className="input input-bordered w-full bg-gray-100 dark:bg-gray-700"
                required
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="tel"
                placeholder="Phone Number"
                className="input input-bordered w-full bg-gray-100 dark:bg-gray-700"
                required
              />
              <input
                type="text"
                placeholder="Subject"
                className="input input-bordered w-full bg-gray-100 dark:bg-gray-700"
                required
              />
            </div>
            <textarea
              placeholder="Write your message..."
              className="textarea textarea-bordered w-full h-32 bg-gray-100 dark:bg-gray-700"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Send Message
            </button>
          </form>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">
            Get in Touch
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Address</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  123 Fashion Street, Dhaka, Bangladesh
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaBuilding className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Corporate Office</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Level-7, Tendora Tower, Gulshan Avenue, Dhaka
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Warehouse</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Savar Industrial Zone, Dhaka, Bangladesh
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaEnvelope className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Email</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  support@tendora.com <br /> business@tendora.com
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaPhoneAlt className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Phone</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  +880 1234 567 890 <br />
                  Emergency Hotline: 16789
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaHeadset className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Customer Support</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Live Chat | Help Center | Return & Refund Policy
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaRegQuestionCircle className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">FAQ & Info</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Visit our FAQ section for quick answers to common questions.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaClock className="text-blue-600 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Working Hours</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Sat - Thu: 9:00 AM - 9:00 PM <br />
                  Friday: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
            <div className="flex gap-4 text-2xl">
              <a href="#" className="text-blue-600 hover:text-blue-800 transition">
                <FaFacebook />
              </a>
              <a href="#" className="text-pink-600 hover:text-pink-800 transition">
                <FaInstagram />
              </a>
              <a href="#" className="text-sky-500 hover:text-sky-700 transition">
                <FaTwitter />
              </a>
              <a href="#" className="text-green-600 hover:text-green-800 transition">
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* MAP SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto px-4 pb-12"
      >
        <h2 className="text-2xl font-semibold mb-6 text-center text-blue-600">
          Find Us on the Map
        </h2>
        <div className="rounded-lg overflow-hidden shadow-lg">
          <iframe
            title="Tendora Fashion Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.903330261719!2d90.39146397449626!3d23.75087987867779!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8a2e0af6d01%3A0xc4114fcf84b742a4!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sbd!4v1706726714635!5m2!1sen!2sbd"
            width="100%"
            height="400"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </motion.section>

      {/* CALL TO ACTION */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-10 bg-blue-600 text-white"
      >
        <h2 className="text-2xl font-bold mb-2">Still Have Questions?</h2>
        <p className="max-w-xl mx-auto mb-4">
          Our support team is available 24/7 to assist you. Contact us through
          email, phone, or live chat. Your satisfaction is our priority.
        </p>
        <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
          Chat with Support
        </button>
      </motion.div>
    </div>
  );
};

export default Contact;
