import React from "react";
import { motion } from "framer-motion";
import { FaTshirt, FaShoePrints, FaGem, FaShoppingBag, FaStar } from "react-icons/fa";

const fashionSections = [
    {
        id: 1,
        title: "Experience Fashion Shopping",
        desc: "Discover the latest fashion trends, exclusive collections, and designer wear. Shop confidently with fast delivery and secure payment.",
        icon: <FaTshirt className="text-4xl text-pink-500 mb-4" />,
    },
    {
        id: 2,
        title: "Top Categories",
        desc: "Clothing, Shoes, Bags, Accessories, Jewelry, Watches, Sunglasses, and more — all from trusted brands.",
        icon: <FaShoppingBag className="text-4xl text-purple-500 mb-4" />,
    },
    {
        id: 3,
        title: "Trending Products",
        desc: "Latest arrivals, best sellers, and fashion must-haves handpicked for you every season.",
        icon: <FaStar className="text-4xl text-yellow-500 mb-4" />,
    },
    {
        id: 4,
        title: "Exclusive Offers",
        desc: "Seasonal sales, flash deals, bundle offers, and member discounts to keep your style on point.",
        icon: <FaGem className="text-4xl text-blue-500 mb-4" />,
    },
    {
        id: 5,
        title: "Shop Worldwide",
        desc: "Fashion delivered to your doorstep. Enjoy fast shipping within Bangladesh and international delivery options.",
        icon: <FaShoePrints className="text-4xl text-green-500 mb-4" />,
    },
];

const FashionAboutSection = () => {
    return (
        <section className="py-16 px-6 md:px-20 bg-gradient-to-r from-white to-pink-50 dark:from-gray-900 dark:to-gray-800">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-gray-100">
                Welcome to TrendyFashion.com
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className=" grid grid-cols-1 sm:grid-cols-2 col-span-2  gap-2">
                    {fashionSections.map((section) => (
                        <motion.div
                            key={section.id}
                            whileHover={{ scale: 1.05, rotate: 1 }}
                            className=""
                        >
                            {section.icon}
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
                                {section.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-200">{section.desc}</p>
                        </motion.div>
                    ))}
                </div>

               <div className="">
                 {/* Trending Products Example */}
                <div className="mt-10 text-center ">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
                        Trending Products
                    </h3>
                    <p className="text-gray-600 dark:text-gray-200">
                        Shop the latest fashion pieces — T-shirts, Dresses, Sneakers, Bags, Jewelry, Sunglasses, and more — trending this season.
                    </p>
                </div>
                 {/* Categories Grid */}
                <div className="mt-16 ">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center">
                        Popular Fashion Categories
                    </h3>
                    <div className="grid grid-cols-2 col-span-1  gap-4 text-center">
                        {[
                            "Men's Wear",
                            "Women's Wear",
                            "Shoes",
                            "Bags",
                            "Accessories",
                            "Jewelry",
                            "Watches",
                            "Sunglasses",
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.1 }}
                                className="bg-white dark:bg-gray-700 p-4 rounded-xl shadow hover:shadow-lg transition"
                            >
                                <p className="font-medium text-gray-700 dark:text-gray-200">{item}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

               
               </div>

            </div>


        </section>
    );
};

export default FashionAboutSection;
