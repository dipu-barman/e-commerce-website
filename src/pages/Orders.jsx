import React from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaCreditCard,
  FaMoneyBillWave,
  FaCheckCircle,
  FaTruck,
  FaPrint,
  FaFileInvoice,
} from "react-icons/fa";
import { MdOutlineLocalShipping } from "react-icons/md";
import { SiStripe } from "react-icons/si";

const Orders = () => {
  // 📝 Example order data (replace with your real data)
  const order = {
    orderId: "ORD-524398",
    date: "17 Oct 2025",
    status: "Shipped",
    paymentMethod: "bkash",
    totalAmount: 150.99,
    deliveryCharge: 5.0,
    customer: {
      fullName: "John Doe",
      email: "john@example.com",
      phone: "+8801777777777",
      address: "House 15, Road 12, Gulshan",
      city: "Dhaka",
      country: "Bangladesh",
      postalCode: "1212",
    },
    products: [
      {
        id: 1,
        name: "Men's Running Shoes",
        size: "42",
        quantity: 1,
        price: 75.0,
        image: "https://i.ibb.co.com/6WFm7qF/shoes.jpg",
      },
      {
        id: 2,
        name: "Sport T-Shirt",
        size: "M",
        quantity: 2,
        price: 35.0,
        image: "https://i.ibb.co.com/gZRyHmy/tshirt.jpg",
      },
    ],
  };

  const subtotal = order.products.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const total = subtotal + order.deliveryCharge;

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700"
        >
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Order Summary
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Order ID: <span className="font-semibold">{order.orderId}</span> •{" "}
              {order.date}
            </p>
          </div>
          <div
            className={`mt-3 md:mt-0 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 ${
              order.status === "Shipped"
                ? "bg-green-100 text-green-600"
                : "bg-yellow-100 text-yellow-600"
            }`}
          >
            <FaTruck />
            {order.status}
          </div>
        </motion.div>

        {/* Customer Info + Payment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Customer Information */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <FaUser className="text-blue-600" /> Customer Information
            </h3>
            <p className="text-gray-700 dark:text-gray-300 font-medium">
              {order.customer.fullName}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {order.customer.email}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-2 mt-2">
              <FaPhoneAlt /> {order.customer.phone}
            </p>
          </div>

          {/* Shipping Information */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <FaMapMarkerAlt className="text-blue-600" /> Shipping Address
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              {order.customer.address}
            </p>
            <p className="text-gray-500 dark:text-gray-400">
              {order.customer.city}, {order.customer.country}
            </p>
            <p className="text-gray-500 dark:text-gray-400">
              Postal Code: {order.customer.postalCode}
            </p>
          </div>
        </motion.div>

        {/* Payment Method + Total */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
        >
          <div className="flex items-center gap-3">
            {order.paymentMethod === "card" && (
              <SiStripe className="text-blue-600 text-2xl" />
            )}
            {order.paymentMethod === "bkash" && (
              <FaMoneyBillWave className="text-pink-600 text-2xl" />
            )}
            {order.paymentMethod === "nagad" && (
              <FaMoneyBillWave className="text-orange-600 text-2xl" />
            )}
            {order.paymentMethod === "cod" && (
              <FaCreditCard className="text-green-600 text-2xl" />
            )}
            <div>
              <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                Payment Method
              </h4>
              <p className="text-gray-500 text-sm capitalize">
                {order.paymentMethod}
              </p>
            </div>
          </div>

          <div className="text-right">
            <h4 className="text-xl font-bold text-gray-800 dark:text-white">
              Total: ${total.toFixed(2)}
            </h4>
            <p className="text-sm text-gray-500">
              (Includes ${order.deliveryCharge.toFixed(2)} Delivery Charge)
            </p>
          </div>
        </motion.div>

        {/* Ordered Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <MdOutlineLocalShipping className="text-blue-600" /> Ordered Products
          </h3>
          <div className="space-y-4">
            {order.products.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-white/70 dark:bg-gray-700/40 p-3 rounded-lg border border-gray-100 dark:border-gray-600 hover:shadow transition"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg shadow"
                  />
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Size: {item.size} • Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <p className="font-semibold text-blue-600">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-end gap-4"
        >
          <button className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 px-5 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <FaFileInvoice /> Download Invoice
          </button>
          <button className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 px-5 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <FaPrint /> Print
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
            <FaCheckCircle /> Track Order
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Orders;
