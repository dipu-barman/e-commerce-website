import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const sliderData = [
  {
    id: 1,
    title: "Elegant Summer Collection",
    desc: "Breeze through summer with our latest styles designed for comfort and elegance.",
    img: "https://i.ibb.co.com/0pfTGz91/Fashion-Sale-Poster-Template.jpg",
  },
  {
    id: 2,
    title: "Best Seller Picks",
    desc: "Our top-rated outfits loved by thousands of customers worldwide.",
    img: "https://i.ibb.co.com/B72SdTm/322c7249-0d89-42be-baed-f79f4f4206e8.jpg",
  },
  {
    id: 3,
    title: "Luxury Winter Wear",
    desc: "Stay warm and stylish with our premium winter jackets and knitwear.",
    img: "https://i.ibb.co.com/QvCBRBZF/1d1fc67e-a6ba-401c-9c86-22119d35d266.jpg",
  },
  {
    id: 4,
    title: "Streetwear Essentials",
    desc: "Trendy hoodies, sneakers, and tees designed for a bold and modern look.",
    img: "https://i.ibb.co.com/6cBhthDC/download-2.jpg",
  },
  {
    id: 5,
    title: "Exclusive Party Collection",
    desc: "Shine at every occasion with our glamorous party wear outfits.",
    img: "https://i.ibb.co.com/7JCcDk50/5fcc84c9-064b-4d36-9568-90936a1d012a.jpg",
  },
];


const AccordionSlider = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-gradient-to-r from-pink-50 via-white to-pink-50 py-12">
      <h2 className="text-3xl font-bold text-center mb-10">Our Highlights</h2>

      <div className="w-11/12 mx-auto flex flex-col md:flex-row items-center gap-8">
        {/* Accordion Navigation */}
        <div className="w-full md:w-1/3 space-y-4">
          {sliderData.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setCurrent(index)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${
                current === index
                  ? "bg-pink-500 text-white border-pink-500 shadow-lg"
                  : "bg-white text-gray-700 border-gray-200 hover:border-pink-400"
              }`}
            >
              <h3 className="font-semibold">{item.title}</h3>
              {current === index && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-sm mt-2"
                >
                  {item.desc}
                </motion.p>
              )}
            </button>
          ))}
        </div>

        {/* Slider Section */}
        <div className="relative w-full md:w-2/3 h-[400px] rounded-2xl overflow-hidden shadow-xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={sliderData[current].id}
              src={sliderData[current].img}
              alt={sliderData[current].title}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
              className="absolute w-full h-full object-contain "
            />
          </AnimatePresence>

          {/* Slider Controls */}
          <div className="absolute inset-0 flex items-center justify-between px-4">
            <button
              onClick={() =>
                setCurrent((prev) =>
                  prev === 0 ? sliderData.length - 1 : prev - 1
                )
              }
              className=" bg-red-600 p-2 rounded-full shadow"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={() => setCurrent((prev) => (prev + 1) % sliderData.length)}
              className="  bg-red-600 p-2 rounded-full shadow"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccordionSlider;
