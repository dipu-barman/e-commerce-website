import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Shopcontext from "../context/Shopcontext";
import {
  FaCreditCard,
  FaTruck,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaUser,
  FaEnvelope,
  FaMoneyBillWave,
  FaMoneyCheckAlt,
  FaBuilding,
  FaGlobeAmericas,
  FaCalendarAlt,
} from "react-icons/fa";
import { SiStripe } from "react-icons/si";
import { MdPayment } from "react-icons/md";
import { motion } from "framer-motion";

const Checkout = () => {
  const { cart, products } = useContext(Shopcontext);
  const [cartData, setCartData] = useState([]);
  const navigate = useNavigate(); // ✅ Added navigate hook
  const deliveryCharge = 5;

  useEffect(() => {
    const data = [];
    for (const productId in cart) {
      const productInfo = products.find((p) => p.id == productId);
      if (!productInfo) continue;
      for (const size in cart[productId]) {
        data.push({
          ...productInfo,
          productId,
          size,
          quantity: cart[productId][size],
        });
      }
    }
    setCartData(data);
  }, [cart, products]);

  const subtotal = cartData.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const totalAmount = subtotal + (cartData.length > 0 ? deliveryCharge : 0);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "Bangladesh",
    state: "",
    city: "",
    address: "",
    apartment: "",
    postalCode: "",
    deliveryDate: "",
    notes: "",
    paymentMethod: "card",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    console.log("✅ Order Data:", { formData, cartData, totalAmount });
    alert(`✅ Order placed with ${formData.paymentMethod.toUpperCase()}!`);

    // ✅ Navigate to order page after placing order
    navigate("/order");
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Form Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 rounded-2xl shadow-xl p-6 space-y-6 border border-white/30"
        >
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <FaTruck className="text-blue-600" /> Shipping Information
          </h2>

          <form onSubmit={handlePlaceOrder} className="space-y-4">
            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative group">
                <FaUser className="absolute top-3 left-3 text-gray-400 group-focus-within:text-blue-500" />
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="input input-bordered w-full bg-white/70 dark:bg-gray-700 pl-10 focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="relative group">
                <FaEnvelope className="absolute top-3 left-3 text-gray-400 group-focus-within:text-blue-500" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="input input-bordered w-full bg-white/70 dark:bg-gray-700 pl-10 focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Phone + Country */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative group">
                <FaPhoneAlt className="absolute top-3 left-3 text-gray-400 group-focus-within:text-blue-500" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input input-bordered w-full bg-white/70 dark:bg-gray-700 pl-10 focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="relative group">
                <FaGlobeAmericas className="absolute top-3 left-3 text-gray-400 group-focus-within:text-blue-500" />
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="select select-bordered w-full bg-white/70 dark:bg-gray-700 pl-10 focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option>Bangladesh</option>
                  <option>India</option>
                  <option>USA</option>
                  <option>UK</option>
                  <option>Canada</option>
                </select>
              </div>
            </div>

            {/* State + City */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative group">
                <FaBuilding className="absolute top-3 left-3 text-gray-400 group-focus-within:text-blue-500" />
                <input
                  type="text"
                  name="state"
                  placeholder="State / Division"
                  value={formData.state}
                  onChange={handleChange}
                  className="input input-bordered w-full bg-white/70 dark:bg-gray-700 pl-10 focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="relative group">
                <FaMapMarkerAlt className="absolute top-3 left-3 text-gray-400 group-focus-within:text-blue-500" />
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  className="input input-bordered w-full bg-white/70 dark:bg-gray-700 pl-10 focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            {/* Address + Apartment */}
            <input
              type="text"
              name="address"
              placeholder="Street Address"
              value={formData.address}
              onChange={handleChange}
              className="input input-bordered w-full bg-white/70 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              name="apartment"
              placeholder="Apartment / Floor (Optional)"
              value={formData.apartment}
              onChange={handleChange}
              className="input input-bordered w-full bg-white/70 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500"
            />

            {/* Postal + Delivery Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="postalCode"
                placeholder="Postal Code / ZIP"
                value={formData.postalCode}
                onChange={handleChange}
                className="input input-bordered w-full bg-white/70 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500"
                required
              />
              <div className="relative group">
                <FaCalendarAlt className="absolute top-3 left-3 text-gray-400 group-focus-within:text-blue-500" />
                <input
                  type="date"
                  name="deliveryDate"
                  value={formData.deliveryDate}
                  onChange={handleChange}
                  className="input input-bordered w-full bg-white/70 dark:bg-gray-700 pl-10 focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Notes */}
            <textarea
              name="notes"
              placeholder="Order Notes (Optional)"
              value={formData.notes}
              onChange={handleChange}
              className="textarea textarea-bordered w-full bg-white/70 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500"
              rows={3}
            ></textarea>
          </form>
        </motion.div>

        {/* Right Summary Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 rounded-2xl shadow-xl p-6 space-y-6 border border-white/30"
        >
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Order Summary
          </h2>
          <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
            {cartData.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-white/80 dark:bg-gray-700/50 p-3 rounded-lg shadow-sm border border-gray-100 dark:border-gray-600 hover:scale-[1.01] transition"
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
                      Size: {item.size}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <p className="font-semibold text-blue-600">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 space-y-2 text-gray-700 dark:text-gray-200 text-lg">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>${deliveryCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-xl">
              <span>Total</span>
              <span className="text-green-600">${totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2 flex items-center gap-2">
              <FaCreditCard className="text-blue-600" /> Payment Method
            </h3>
            <div className="space-y-3">
              {[
                { value: "card", icon: <SiStripe className="text-blue-600" />, label: "Stripe / Card" },
                { value: "bkash", icon: <FaMoneyBillWave className="text-pink-600" />, label: "Bkash" },
                { value: "nagad", icon: <FaMoneyBillWave className="text-orange-500" />, label: "Nagad" },
                { value: "rocket", icon: <MdPayment className="text-purple-600" />, label: "Rocket" },
                { value: "cod", icon: <FaMoneyCheckAlt className="text-green-600" />, label: "Cash on Delivery" },
              ].map((method) => (
                <label
                  key={method.value}
                  className={`flex items-center gap-3 cursor-pointer bg-white/40 dark:bg-gray-700/40 p-3 rounded-lg hover:shadow-md transition ${
                    formData.paymentMethod === method.value
                      ? "border-2 border-blue-500"
                      : "border border-transparent"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.value}
                    checked={formData.paymentMethod === method.value}
                    onChange={handleChange}
                    className="radio radio-primary"
                  />
                  {method.icon}
                  <span className="font-medium text-gray-800 dark:text-gray-200">
                    {method.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handlePlaceOrder}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 text-white py-3 rounded-xl font-semibold shadow-md transition"
          >
            Confirm & Place Order
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Checkout;
