import { ArrowBigDown, ArrowUpAZ } from 'lucide-react';
import React, { useContext, useEffect, useState } from 'react';
import { IoIosArrowForward } from 'react-icons/io';
import product from '../assets/product.json/all .json';
import BestProductCard from '../commponets/BestProductCard';
import Searchbar from '../commponets/Searchbar';
import { div } from 'framer-motion/client';
import Shopcontext from '../context/Shopcontext';

const Collection = () => {
  const [showFilter, setshowFilter] = useState(false);
  const [fillter, setfillter] = useState(product);
  const [category, setcategory] = useState([]);
  const [subcategory, setsubcategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState([]); // ✅ Added for main category
  const [sortOption, setsortOption] = useState("relavent");
  const {search, setSearch, showSearch, setshowSearch } = useContext(Shopcontext);

  // ✅ Toggle subcategory (Men / Women / Kids)
  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setcategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setcategory((prev) => [...prev, e.target.value]);
    }
  };

  // ✅ Toggle collection (Casual / Winter / Sports ...)
  const toggleSubCategory = (e) => {
    if (subcategory.includes(e.target.value)) {
      setsubcategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setsubcategory((prev) => [...prev, e.target.value]);
    }
  };

  // ✅ Toggle main category (T-Shirt / Shoes / etc.)
  const toggleMainCategory = (e) => {
    if (selectedCategory.includes(e.target.value)) {
      setSelectedCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setSelectedCategory((prev) => [...prev, e.target.value]);
    }
  };

  // ✅ Apply Filter
  const applyFilter = () => {
    let productcopy = product.slice();

    if (showSearch && search){
      productcopy =productcopy.filter(item =>item.name.toLowerCase().includes(search.toLowerCase()))
    }

    // ✅ Filter by subcategory (Men / Women / Kids)
    if (category.length > 0) {
      productcopy = productcopy.filter((item) => category.includes(item.subcategory));
    }

    // ✅ Filter by collection (Casual / Winter / Sports ...)
    if (subcategory.length > 0) {
      productcopy = productcopy.filter((item) => subcategory.includes(item.collection));
    }

    // ✅ Filter by main category (T-Shirt / Shoes / etc.)
    if (selectedCategory.length > 0) {
      productcopy = productcopy.filter((item) => selectedCategory.includes(item.category));
    }

    // ✅ Sorting
    if (sortOption === "low-high") {
      productcopy.sort((a, b) => a.price - b.price);
    } else if (sortOption === "high-low") {
      productcopy.sort((a, b) => b.price - a.price);
    }

    setfillter(productcopy);
  };

  useEffect(() => {
    applyFilter();
  }, [category, subcategory, selectedCategory, sortOption,search,showSearch]);

  return (
    <div>
      <div className=' mt-5'><Searchbar></Searchbar></div>
    <div className="w-11/12 mx-auto mt-6 flex flex-col lg:flex-row gap-6">


      {/* ================= Filter Section ================= */}
      <div className="lg:w-48">
        <div
          className="flex justify-between items-center lg:block cursor-pointer mb-4"
          onClick={() => setshowFilter(!showFilter)}
        >
          <p className="text-2xl font-bold">FILTER</p>
          <IoIosArrowForward
            className={`mt-1 transition-transform duration-300 lg:hidden ${showFilter ? "rotate-90" : ""}`}
          />
        </div>

        <div
          className={`space-y-4 transition-all duration-300 ${showFilter ? "block" : "hidden lg:block"
            }`}
        >
          {/* Subcategory (Men/Women/Kids) */}
          <div className=" border border-base-300 shadow-sm p-4 rounded-lg ">
            <p className="font-bold mb-2">SUBCATEGORY</p>
            <div className="form-control space-y-1">
              <label className="cursor-pointer flex gap-2 items-center">
                <input type="checkbox" value="Men" onChange={toggleCategory} className="checkbox checkbox-md bg-base-300 text-red-300" />
                <span>MEN</span>
              </label>
              <label className="cursor-pointer flex gap-2 items-center">
                <input type="checkbox" value="Women" onChange={toggleCategory} className="checkbox checkbox-md bg-base-300 text-red-300" />
                <span>WOMEN</span>
              </label>
              <label className="cursor-pointer flex gap-2 items-center">
                <input type="checkbox" value="Kids" onChange={toggleCategory} className="checkbox checkbox-md bg-base-300 text-red-300" />
                <span>KIDS</span>
              </label>
            </div>
          </div>

          {/* Main Category (T-Shirt / Shoes / etc.) */}
          <div className=" border border-base-300 shadow-sm p-4 rounded-lg ">
            <p className="font-bold mb-2">CATEGORY</p>
            <div className="form-control space-y-1">
              {["T-Shirt", "Shoes", "Pants", "Jacket"].map((cat) => (
                <label key={cat} className="cursor-pointer flex gap-2 items-center">
                  <input
                    type="checkbox"
                    value={cat}
                    onChange={toggleMainCategory}
                    className="checkbox checkbox-md bg-base-300 text-red-300"
                  />
                  <span>{cat.toUpperCase()}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Collection Type (Casual / Sports / etc.) */}
          <div className=" border border-base-300 shadow-sm p-4 rounded-lg ">
            <p className="font-bold mb-2">TYPE</p>
            <div className="form-control space-y-1">
              {["Casual", "Winter", "Party", "Sports", "Formal"].map((type) => (
                <label key={type} className="cursor-pointer flex gap-2 items-center">
                  <input
                    type="checkbox"
                    value={type}
                    onChange={toggleSubCategory}
                    className="checkbox checkbox-md bg-base-300 text-red-300"
                  />
                  <span>{type.toUpperCase()}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= Product Section ================= */}
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-3">
          <h2 className="text-2xl font-bold text-center sm:text-left">All COLLECTION --</h2>

          <div className="form-control w-full sm:w-auto">
            <select
              className="select select-bordered select-md w-full max-w-xs 
               bg-white text-gray-800 border-gray-300
               dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600
               focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              value={sortOption}
              onChange={(e) => setsortOption(e.target.value)}
            >
              <option value="relavent">Sort by: relevant</option>
              <option value="low-high">Sort by: low to high</option>
              <option value="high-low">Sort by: high to low</option>
            </select>
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {fillter.map((item) => (
            <BestProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div></div>

  );
};

export default Collection;
