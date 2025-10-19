import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md p-8 mx-4"
      >
        {/* HEADER */}
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Welcome Back
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
          Log in to access your Tendora Fashion account
        </p>

        {/* LOGIN FORM */}
        <form className="space-y-5">
          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                placeholder="you@example.com"
                className="input input-bordered w-full pl-10 bg-gray-100 dark:bg-gray-700"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 font-medium">Password</label>
            <div className="relative">
              <FaLock className="absolute left-3 top-3 text-gray-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="input input-bordered w-full pl-10 bg-gray-100 dark:bg-gray-700"
                required
              />
            </div>
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="checkbox checkbox-sm" />
              Remember me
            </label>
            <a href="#" className="text-blue-600 hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Log In
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
          <p className="mx-3 text-gray-500">OR</p>
          <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
        </div>

        {/* Social Login (optional structure) */}
        <div className="flex flex-col gap-3">
          <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg">
            Continue with Google
          </button>
          <button className="w-full bg-blue-800 hover:bg-blue-900 text-white py-2 rounded-lg">
            Continue with Facebook
          </button>
        </div>

        {/* Footer */}
        <p className="text-center text-sm mt-6 text-gray-600 dark:text-gray-300">
          Don’t have an account?{" "}
          <Link  to="/register" className="text-blue-600 font-semibold hover:underline">
            Create one
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
