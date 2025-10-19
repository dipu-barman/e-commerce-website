import React from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Sophia Khan",
    review: "Absolutely loved the dress! The quality is top-notch and delivery was super fast.",
    rating: 5,
    img: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: 2,
    name: "Rahul Das",
    review: "Shoes are very comfortable. Highly recommend this store!",
    rating: 4,
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    name: "Emily Watson",
    review: "Best online shopping experience. Amazing packaging and support.",
    rating: 5,
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 4,
    name: "James Miller",
    review: "Ordered a blazer and it fits perfectly. The fabric feels premium and elegant.",
    rating: 5,
    img: "https://randomuser.me/api/portraits/men/55.jpg",
  },
  {
    id: 5,
    name: "Anika Roy",
    review: "The sari I bought is gorgeous! Everyone complimented me at the party.",
    rating: 5,
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 px-6 md:px-20 bg-gradient-to-r from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800 dark:text-gray-100">
        What Our Customers Say
      </h2>
      <div className="grid md:grid-cols-5 gap-8">
        {testimonials.map((t) => (
          <motion.div
            key={t.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-gray-700 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center"
          >
            <img
              src={t.img}
              alt={t.name}
              className="w-20 h-20 rounded-full mb-4 border-4 border-pink-400"
            />
            <p className="text-gray-600 dark:text-gray-200 mb-4">{t.review}</p>
            <div className="flex justify-center mb-3">
              {[...Array(t.rating)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400 text-lg" />
              ))}
            </div>
            <h4 className="font-semibold text-gray-800 dark:text-gray-100">{t.name}</h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
