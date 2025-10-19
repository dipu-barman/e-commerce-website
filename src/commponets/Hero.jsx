import React from "react";
import { motion } from "framer-motion";
import { FaShippingFast, FaUndoAlt, FaHeadset } from "react-icons/fa";
import bag from "./../assets/Animation-json/Shopping bag.json"
import con from "./../assets/Animation-json/Confetti.json"
import Lottie from "lottie-react";
const Hero = () => {
    return (
        <section className="relative bg-gradient-to-r from-pink-100 via-white to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-800">
            <div className="container mx-auto flex justify-between flex-col-reverse lg:flex-row items-center px-8 py-12 ">

                {/* Left Content */}
                <motion.div
                    initial={{ x: -60 }}
                    animate={{ x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center lg:text-left max-w-lg"
                >
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-snug">
                        Elevate Your <span className="text-pink-600">Style</span> with
                        Our Premium Collection
                    </h1>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                        Discover the latest fashion trends and exclusive dresses
                        designed to make you stand out.
                    </p>

                    <div className="mt-6 flex  justify-center lg:justify-start  gap-4">
                        <motion.div whileHover={{ scale: 1.05 }}>
                            <button className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-xl shadow-lg">
                                Shop Now
                            </button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }}>
                            <button className="px-6 py-3 rounded-xl border-2 border-pink-600 text-pink-600 dark:text-pink-400 hover:bg-pink-50 dark:hover:bg-gray-800">
                                Explore Collection
                            </button>
                        </motion.div>
                    </div>

                    {/* Trust Icons */}
                    <div className="mt-8 flex justify-center lg:justify-start gap-6 text-gray-700 dark:text-gray-300">
                        <div className="flex items-center gap-2">
                            <FaShippingFast className="text-pink-600 text-xl" />
                            <span className="text-sm">Free Delivery</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaUndoAlt className="text-pink-600 text-xl" />
                            <span className="text-sm">Easy Returns</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaHeadset className="text-pink-600 text-xl" />
                            <span className="text-sm">24/7 Support</span>
                        </div>
                    </div>
                </motion.div>

                <div>
                    <div className=" w-80 h-36">
                        <Lottie animationData={con} loop={true} />
                    </div>
                    
                    <div className="w-96 h-96">
                        {/* <Lottie animationData={con} loop={true} /> */}

                        <Lottie animationData={bag} loop={true} />
                    </div>
                </div>


                {/* Right Images Grid */}
                <div className="grid mt-10 lg:mt-0 grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Top Left (span-1) */}
                    <motion.img
                        src="https://i.ibb.co.com/HDpGm8Mh/00e7fa60-1d35-4fbb-964f-405edd205fe2.jpg"
                        alt="Fashion 1"
                        className="rounded-2xl shadow-lg h-[220px] w-full object-cover col-span-1"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                    />

                    <motion.img
                        src="https://i.ibb.co.com/CpKBm751/Step-into-a-futuristic-street-scene-split-black.jpg"
                        alt="Fashion 4"
                        className="rounded-2xl  shadow-lg object-cover h-[220px] w-full col-span-1 block sm:hidden"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                    />

                    {/* Top Right (span-2) */}
                    <motion.img
                        src="https://i.ibb.co.com/F4NgyXrg/kombin-basit-minimal-sade.jpg"
                        alt="Fashion 2"
                        className="rounded-2xl shadow-lg  h-[220px] w-full col-span-2"
                        whileHover={{ rotate: 2, scale: 1.03 }}
                        transition={{ duration: 0.5 }}
                    />

                    {/* Bottom Left (span-2) */}
                    <motion.img
                        src="https://i.ibb.co.com/4RjkFj2C/2e1217c1-03dc-43a4-a2a2-1b296e7cba71.jpg"
                        alt="Fashion 3"
                        className="rounded-2xl shadow-lg object-cover h-[220px] w-full col-span-2"
                        whileHover={{ rotate: -2, scale: 1.03 }}
                        transition={{ duration: 0.5 }}
                    />

                    {/* Bottom Right (span-1) */}
                    <motion.img
                        src="https://i.ibb.co.com/CpKBm751/Step-into-a-futuristic-street-scene-split-black.jpg"
                        alt="Fashion 4"
                        className="rounded-2xl shadow-lg object-cover h-[220px] w-full col-span-1 hidden sm:block"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>

            {/* Background Effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-pink-200/20 via-transparent  dark:to-gray-900 pointer-events-none"></div>
        </section>
    );
};

export default Hero;
