import React, { useState, useContext } from 'react';
import { BiX } from 'react-icons/bi';
import Shopcontext from '../context/Shopcontext';
import { SearchCheck, SearchIcon } from 'lucide-react';
import { div } from 'framer-motion/m';

const Searchbar = () => {
 
  const {search, setSearch, showSearch, setshowSearch } = useContext(Shopcontext);

  return (
    <div className="w-full flex justify-center mt-4">
      {showSearch && (
        
       
          <div className='flex'>
             <div className="flex items-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full shadow-md transition-all duration-300 ease-in-out  px-4 py-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search here..."
            className="flex-1 outline-none bg-transparent text-gray-700 dark:text-gray-200 placeholder-gray-400 px-2 w-72 lg:w-80"
          />
          <SearchIcon></SearchIcon>
         
        </div>
        <button
            onClick={() => setshowSearch(false)}
            className="text-gray-500 text-2xl hover:text-red-500 transition duration-200 p-1 rounded-full"
          >
            <BiX size={32} />
          </button>
          </div>
      )}
       
    </div>
  );
};

export default Searchbar;
