import React, { useState, useEffect, use } from 'react';
import { FaBars, FaHome, FaInfoCircle, FaPhone, FaSearch, FaShoppingCart, FaTimes, FaTshirt, FaUser, FaSun, FaMoon } from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';
import Shopcontext from '../context/Shopcontext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {showSearch ,setshowSearch,getcart} = use(Shopcontext)
   const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");
  return (
    <div className="  shadow-lg  w-full  transition-colors duration-500 ">
      <div className="container mx-auto flex items-center justify-between py-5 px-3 lg:px-10">
        {/* Logo */}
        <div className=''>
          <h1 className="text-3xl font-extrabold tracking-tight drop-shadow-lg flex items-center gap-1 backdrop-blur-md ">
            🛍️Trendora
          </h1>
        </div>

        {/* Desktop Menu */}
       <div className='lg:bg-gray-50 dark:bg-gradient-to-r dark:from-[#1E293B] dark:via-[#0F172A] dark:to-black p-3 rounded-2xl shadow-sm'>
  <ul className="hidden sm:flex gap-8 font-semibold text-lg text-gray-800 dark:text-gray-100 transition-colors duration-300">
            <NavLink to="/" className={({ isActive }) => isActive ? 'border-b-2 border-blue-700 pb-1' : 'hover:border-b-2 hover:border-white pb-1'}>
              Home
            </NavLink>
            <NavLink to="/collection" className={({ isActive }) => isActive ? 'border-b-2 border-blue-700 pb-1' : 'hover:border-b-2 hover:border-white pb-1'}>
              COLLECTION
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'border-b-2 border-blue-700 pb-1' : 'hover:border-b-2 hover:border-white pb-1'}>
              ABOUT
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? 'border-b-2 border-blue-700 pb-1' : 'hover:border-b-2 hover:border-white pb-1'}>
              CONTACT
            </NavLink>
          </ul>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4   ">
          {/* Search */}
          <div><FaSearch onClick={()=>setshowSearch(true)} className=" dark:text-gray-300 cursor-pointer transition-colors" size={18} /></div>
          

          {/* Cart */}
          <div className='relative hover:text-black'>
            <Link to='/cart' className='relative'>
              <FaShoppingCart size={24} className="hover:text-gray-200 dark:hover:text-gray-300 transition-colors" />
              <span className='absolute -top-2 -right-2 bg-white text-indigo-600 font-bold rounded-full text-xs w-5 h-5 flex items-center justify-center shadow-md'>
              {getcart()}
              </span>
            </Link>
          </div>

          {/* Profile */}
          <div className="group relative">
            <Link to='/login'><FaUser className=" dark:text-gray-300 cursor-pointer hover:text-gray-200 dark:hover:text-white transition-colors" size={24} /></Link>
            <div className='group-hover:block hidden absolute right-0 mt-2 w-44 bg-white dark:bg-gray-800 text-black dark:text-gray-200 rounded-xl shadow-lg py-3 transition-colors'>
              <p className='px-4 py-2 hover:bg-indigo-100 dark:hover:bg-gray-700 cursor-pointer transition-all'>My Profile</p>
              <p className='px-4 py-2 hover:bg-indigo-100 dark:hover:bg-gray-700 cursor-pointer transition-all'>Orders</p>
              <p className='px-4 py-2 hover:bg-indigo-100 dark:hover:bg-gray-700 cursor-pointer transition-all'>Logout</p>
            </div>
          </div>

          {/* Theme toggle */}
          <button onClick={toggleTheme} className=" dark:text-gray-300 hover:text-gray-200 dark:hover:text-white transition-colors">
            {theme === 'light' ? <FaMoon size={18} /> : <FaSun size={18} />}
          </button>

          {/* Mobile Hamburger */}
          <button onClick={() => setIsOpen(!isOpen)} className=" sm:hidden">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="sm:hidden bg-indigo-700 dark:bg-gray-900 text-white dark:text-gray-200 flex flex-col gap-4 font-semibold p-6 transition-colors">
          <li onClick={() => setIsOpen(false)}  className="flex items-center gap-2 hover:text-gray-200 dark:hover:text-gray-300 transition-colors">
            <FaHome /> <Link to="/">Home</Link>
          </li>
          <li onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-gray-200 dark:hover:text-gray-300 transition-colors">
            <FaTshirt /> <Link to="/collection">Collection</Link>
          </li>
          <li onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-gray-200 dark:hover:text-gray-300 transition-colors">
            <FaInfoCircle /> <Link to="/about">About</Link>
          </li>
          <li onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-gray-200 dark:hover:text-gray-300 transition-colors">
            <FaPhone /> <Link to="/contact">Contact</Link>
          </li>
          <li onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-gray-200 dark:hover:text-gray-300 transition-colors">
            <FaShoppingCart /> <Link to="/cart">Cart</Link>
          </li>
          <li onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-gray-200 dark:hover:text-gray-300 transition-colors">
            <FaUser /> <Link to="/profile">Profile</Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default Navbar;
