import React from "react";
import { motion } from "framer-motion";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaMoneyBillWave,
  FaUniversity,
  FaCheckCircle,
} from "react-icons/fa";

// You should place the actual logo files in your public or assets folder
// e.g. /public/logos/bkash.svg, /public/logos/nagad.svg, /public/logos/rocket.svg
const methods = [
  { name: "Cash on Delivery", icon: <FaMoneyBillWave />, color: "text-green-500" },
  { name: "Visa", icon: <FaCcVisa />, color: "text-blue-600" },
  { name: "MasterCard", icon: <FaCcMastercard />, color: "text-red-500" },
  { name: "American Express", icon: <FaCcAmex />, color: "text-indigo-500" },
  { name: "Installments", icon: <FaUniversity />, color: "text-teal-500" },
  {
    name: "bKash",
    logo: "https://i.pinimg.com/1200x/b7/3b/cd/b73bcd77662bf6e71454794a10354692.jpg",
  },
  {
    name: "Nagad",
    logo: "https://i.pinimg.com/1200x/bd/be/2d/bdbe2d745a0bb1e1c8be0de3c4431dba.jpg",
  },
  {
    name: "Rocket",
    logo: "https://i.pinimg.com/1200x/b9/8d/cf/b98dcf91891dc2e6cc75aae25df66b97.jpg",
  },
];

export default function PaymentMethods() {
  return (
    <section className="pt-10 px-6 bg-gradient-to-r from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-800 dark:text-gray-100">
        Payment Methods & Verification
      </h2>

      <div className="sm:flex w-10/12 mx-auto" >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6">
        {methods.map((m) => (
          <motion.div
            key={m.name}
            whileHover={{ scale: 1.08, rotate: 1 }}
            className="flex flex-col items-center justify-center p-4 bg-white dark:bg-gray-700 rounded-xl shadow hover:shadow-lg transition"
          >
            {m.logo ? (
              <img
                src={m.logo}
                alt={m.name}
                className="w-12 h-12 object-contain mb-2"
                onError={(e) => {
                  // fallback if logo file missing
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <div className={`text-4xl mb-2 ${m.color}`}>{m.icon}</div>
            )}
            <p className="text-sm font-medium text-gray-700 dark:text-gray-200 text-center">
              {m.name}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 bg-white dark:bg-gray-700 p-6 rounded-2xl shadow text-center max-w-2xl mx-auto">
        <div className="flex justify-center gap-6 flex-wrap mb-3">
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-500 text-lg" />
            <span className="font-medium text-gray-700 dark:text-gray-200">Daraz Verified</span>
          </div>
          <div className="flex items-center gap-2">
            <FaCheckCircle classity="text-green-500 text-lg" />
            <span className="font-medium text-gray-700 dark:text-gray-200">DBID Approved</span>
          </div>
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-300">
          Registration ID: <span className="font-semibold text-pink-500">304903094</span>
        </div>
      </div>

      </div>

      
    </section>
  );
}
