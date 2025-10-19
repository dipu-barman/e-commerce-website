import React from "react";
import { motion } from "framer-motion";

const countries = [
  {
    id: 1,
    name: "France",
    img: "https://i.ibb.co.com/HTgH3WqM/Flag-of-France.jpg",
  },
  {
    id: 2,
    name: "Japan",
    img: "https://i.ibb.co.com/Gf4bMNvk/download-3.jpg",
  },
  {
    id: 3,
    name: "Italy",
    img: "https://i.ibb.co.com/8LFXGpXj/Italy-Large-Flag.jpg",
  },
  {
    id: 4,
    name: "United States",
    img: "https://i.ibb.co.com/MD5wB9RN/download-4.jpg",
  },
  {
    id: 5,
    name: "United Kingdom",
    img: "https://i.ibb.co.com/mF6KmsdM/download-5.jpg",
  },
  {
    id: 6,
    name: "Bangladesh",
    img: "https://i.ibb.co.com/tTt8w5JM/Bangladesh.jpg",
  },

  {
    id: 7,
    name: "India",
    img: "https://i.ibb.co.com/5WhZbC5T/Download-Free-Vectors-Images-Photos-Videos-Vecteezy.jpg",
  },
  {
    id: 8,
    name: "Canada",
    img: "https://i.ibb.co.com/5X97MVjz/From-all-of-us-at-POINTTS-Calgary-we-wish-everyone-a-happy-Canada-Day-Remember-to-drive-safely-and-i.jpg",
  },
  {
    id: 9,
    name: "Nepal",
    img: "https://i.ibb.co.com/nqx7RqRS/Lesser-known-flags-from-around-the-world-Harrison-Flagpoles.jpg",
  },
];

const InternationalCountries = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-gray-50 via-white to-gray-50">
      {/* <h2 className="text-4xl font-bold text-center mb-10">
        Explore International Destinations
      </h2> */}

      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-9 gap-5 w-10/12 mx-auto">
        {countries.map((country) => (
          <motion.div
            key={country.id}
            whileHover={{ scale: 1.05 }}
            className="relative w-28 h-28 overflow-hidden rounded-full shadow-lg group text-center"
          >
            <img
              src={country.img}
              alt={country.name}
              className="w-full h-full transition-transform duration-500 group-hover:scale-110 object-cover rounded-full"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <h3 className="text-white text-lg font-bold">{country.name}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default InternationalCountries;
