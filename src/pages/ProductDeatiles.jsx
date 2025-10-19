import React, { useEffect, useState, useRef,  useContext } from "react";
import { useParams } from "react-router-dom";
import products from "../assets/product.json/all .json";
import {
  FaTruck,
  FaUndo,
  FaMoneyBillWave,
  FaStar,
  FaTags,
  FaShieldAlt,
  FaRegQuestionCircle,
} from "react-icons/fa";
import RealatedProduct from "../commponets/RealatedProduct";
import Shopcontext from "../context/Shopcontext";
import { ToastContainer } from "react-toastify";

const ProductDeatiles = () => {
  const { productId } = useParams();
  const [productdeatiles, setproductdeatiles] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [zoom, setZoom] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [selectedSize, setSelectedSize] = useState(null);
  const imgRef = useRef(null);
  const {addTocart}= useContext(Shopcontext)

  useEffect(() => {
    const productitem = products.find((item) => item.id == productId);
    if (productitem) {
      setproductdeatiles(productitem);
      setActiveImage(productitem.image[0] || productitem.image);
    }
  }, [productId]);

  if (!productdeatiles) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500 dark:text-gray-400 text-lg">
        Loading product details...
      </div>
    );
  }

  const handleMouseMove = (e) => {
    const { left, top, width, height } = imgRef.current.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setPosition({ x, y });
  };

  const handleMouseEnter = () => setZoom(true);
  const handleMouseLeave = () => setZoom(false);

  const staticDescription = `This premium product is designed to deliver unbeatable comfort, 
  style, and durability. Crafted with top-quality materials, it is ideal for daily use, 
  workouts, or casual outings. Its modern design ensures it fits perfectly into any lifestyle.`;

  const features = [
    "100% original and high quality",
    "Lightweight and breathable",
    "Premium stitching and finishing",
    "Sweat-resistant and comfortable",
    "Suitable for all weather conditions",
  ];

  const specifications = [
    { label: "Brand", value: "UrbanFit" },
    { label: "Material", value: productdeatiles.material },
    { label: "Color", value: productdeatiles.color },
    { label: "Weight", value: "450g" },
    { label: "Warranty", value: "6 Months" },
    { label: "Origin", value: "Made in Bangladesh" },
  ];

  const paymentPolicy = `We offer Cash on Delivery (COD) all over the country. 
  You can also pay via major debit/credit cards or mobile banking. 
  Returns are accepted within 7 days if the product is unused, undamaged, and in original packaging.`;

  const offers = [
    "🎉 Get 10% OFF on your first order",
    "💳 Extra 5% OFF on Card Payments",
    "🚚 Free delivery for orders above $50",
  ];

  const careInstructions = [
    "Hand wash with cold water",
    "Do not bleach",
    "Avoid machine drying",
    "Iron at low temperature if needed",
  ];

  const reviews = [
    { name: "John Doe", rating: 5, comment: "Excellent quality and perfect fit!" },
    { name: "Sarah Khan", rating: 4, comment: "Very stylish and comfy. Loved it." },
    { name: "Rafiul Islam", rating: 5, comment: "Amazing fabric and quick delivery!" },
  ];

  const questions = [
    { q: "Is it true to size?", a: "Yes, the sizes are accurate. You can choose your usual size." },
    { q: "Is this washable?", a: "Yes, it can be hand washed or machine washed in gentle mode." },
    { q: "Does it come with a warranty?", a: "Yes, 6 months warranty for stitching and quality issues." },
  ];

  return (
    <div className="w-full mt-5 px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto  dark:bg-gray-900 rounded-lg">
      <ToastContainer></ToastContainer>
      {/* ======================= Product Main Section ======================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* LEFT SIDE - IMAGE SECTION */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6">
          {/* Thumbnail Gallery */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto md:max-h-[500px] no-scrollbar order-2 md:order-1">
            {productdeatiles.image?.map((img, index) => (
              <div
                key={index}
                className={`w-16 h-16 md:w-20 md:h-24 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-300 cursor-pointer hover:scale-105 ${
                  activeImage === img ? "border-blue-600 shadow-lg" : "border-transparent"
                }`}
                onClick={() => setActiveImage(img)}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${index}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Main Image */}
          <div className="flex-1 order-1 md:order-2 relative">
            <div
              className="overflow-hidden rounded-2xl shadow-lg bg-gray-100 dark:bg-gray-800 cursor-crosshair aspect-square md:aspect-[4/5]"
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <img
                ref={imgRef}
                src={activeImage}
                alt={productdeatiles.name}
                className="w-full h-full object-cover transition-opacity duration-300 ease-in-out"
              />
            </div>

            {/* Zoom Modal */}
            {zoom && (
              <div className="hidden lg:block absolute top-0 right-[-680px] w-[650px] h-[650px] overflow-hidden rounded-xl shadow-2xl border bg-white dark:bg-gray-800 z-50">
                <img
                  src={activeImage}
                  alt="Zoomed"
                  className="absolute w-full h-full object-cover scale-150 pointer-events-none select-none"
                  style={{
                    transformOrigin: `${position.x}% ${position.y}%`,
                    transform: `scale(2)`,
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDE - PRODUCT INFO */}
        <div className="flex flex-col justify-center space-y-6">
          <h1 className="text-3xl lg:text-4xl font-bold ">
            {productdeatiles.name}
          </h1>

          <div className="flex flex-wrap gap-2">
            <span className="bg-blue-600  px-3 py-1 rounded-full text-xs sm:text-sm">
              {productdeatiles.category}
            </span>
            <span className="bg-green-600  px-3 py-1 rounded-full text-xs sm:text-sm">
              {productdeatiles.subcategory}
            </span>
            <span className="bg-purple-600  px-3 py-1 rounded-full text-xs sm:text-sm">
              {productdeatiles.collection}
            </span>
          </div>

          <p className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
            ${productdeatiles.price.toFixed(2)}
          </p>

          <div className=" space-y-3 text-sm sm:text-base">
            <p><span className="font-semibold">Color:</span> {productdeatiles.color}</p>
            <p><span className="font-semibold">Material:</span> {productdeatiles.material}</p>
            <p><span className="font-semibold">Stock:</span> {productdeatiles.stock} available</p>
            <p className="flex items-center gap-2">
              <span className="font-semibold">Rating:</span>
              {[...Array(Math.round(productdeatiles.rating))].map((_, i) => (
                <FaStar key={i} className="text-amber-500" />
              ))}
              <span>({productdeatiles.rating})</span>
            </p>
          </div>

          {/* Size Selector */}
          <div>
            <p className="font-semibold mb-3 ">Select Size:</p>
            <div className="flex flex-wrap gap-2">
              {productdeatiles.size.map((size) => (
                <button
                  key={size}
                  className={`border px-4 py-2 rounded-md transition-all text-sm sm:text-base ${
                    selectedSize === size
                      ? "bg-blue-600 text-white border-blue-600"
                      : "hover:bg-blue-100 dark:hover:bg-gray-700 dark:text-gray-200"
                  }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Delivery & Return Options */}
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs sm:text-sm">
            <div className="flex flex-col items-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <FaTruck className="text-blue-600  text-lg sm:text-xl mb-1" />
              <p className="text-black dark:text-white">Free Shipping</p>
            </div>
            <div className="flex flex-col items-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <FaMoneyBillWave className="text-green-600 text-lg sm:text-xl mb-1" />
              <p className="text-black dark:text-white">Cash on Delivery</p>
            </div>
            <div className="flex flex-col items-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <FaUndo className="text-amber-600 text-lg sm:text-xl mb-1" />
              <p className="text-black dark:text-white">7 Days Return</p>
            </div>
          </div>

          <button onClick={()=>addTocart(productdeatiles.id,selectedSize)} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-300 text-base sm:text-lg">
            Add to Cart 🛒
          </button>
        </div>
      </div>

      {/* ======================= ABOUT SECTION ======================= */}
      <div className="mt-12 border-t pt-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
          About this Product
        </h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
          {staticDescription}
        </p>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base mt-3">
          This product is crafted with exceptional quality and attention to detail,
          designed to offer both style and comfort. It features premium materials that
          ensure durability and long-lasting performance, making it a perfect choice
          for everyday use or special occasions.
        </p>
      </div>

      {/* ======================= FEATURES ======================= */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
          Key Features
        </h2>
        <ul className="list-disc ml-6 text-gray-600 dark:text-gray-300 space-y-2 text-sm sm:text-base">
          {features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </div>

      {/* Related Products */}
      <div className="mt-8 w-full">
        <RealatedProduct
          category={productdeatiles.category}
          subcategory={productdeatiles.subcategory}
          collection={productdeatiles.collection}
        />
      </div>

      {/* ======================= SPECIFICATIONS ======================= */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
          Specifications
        </h2>
        <div className="w-full border rounded-xl overflow-hidden">
          {specifications.map((spec, idx) => (
            <div
              key={idx}
              className={`border-b last:border-none p-4 ${
                idx % 2 === 0 ? "bg-gray-50 dark:bg-gray-800" : ""
              }`}
            >
              <div className="flex flex-col sm:flex-row">
                <div className="font-semibold text-gray-700 dark:text-gray-200 w-full sm:w-1/3 mb-1 sm:mb-0">
                  {spec.label}
                </div>
                <div className="text-gray-600 dark:text-gray-300 w-full sm:w-2/3">
                  {spec.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ======================= OFFERS ======================= */}
      <div className="mt-8 bg-blue-50 dark:bg-gray-800 p-6 rounded-xl shadow">
        <div className="flex items-center gap-2 mb-4">
          <FaTags className="text-blue-600 text-2xl" />
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
            Special Offers
          </h2>
        </div>
        <ul className="list-disc ml-6 text-gray-600 dark:text-gray-300 space-y-2 text-sm sm:text-base">
          {offers.map((offer, idx) => (
            <li key={idx}>{offer}</li>
          ))}
        </ul>
      </div>

      {/* ======================= CARE INSTRUCTIONS ======================= */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
          Care Instructions
        </h2>
        <ul className="list-disc ml-6 text-gray-600 dark:text-gray-300 space-y-2 text-sm sm:text-base">
          {careInstructions.map((c, idx) => (
            <li key={idx}>{c}</li>
          ))}
        </ul>
      </div>

      {/* ======================= PAYMENT POLICY ======================= */}
      <div className="mt-8 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow">
        <div className="flex items-center gap-2 mb-4">
          <FaShieldAlt className="text-green-600 text-2xl" />
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
            Payment & Return Policy
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
          {paymentPolicy}
        </p>
      </div>

      {/* ======================= REVIEWS ======================= */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
          Customer Reviews
        </h2>
        <div className="space-y-4">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl shadow flex flex-col gap-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <span className="font-semibold text-gray-800 dark:text-gray-200">
                  {review.name}
                </span>
                <span className="flex gap-1 mt-1 sm:mt-0">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} className="text-amber-500" />
                  ))}
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ======================= Q & A ======================= */}
      <div className="mt-10">
        <div className="flex items-center gap-2 mb-4">
          <FaRegQuestionCircle className="text-blue-600 text-2xl" />
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
            Customer Q & A
          </h2>
        </div>
        <div className="space-y-4">
          {questions.map((item, idx) => (
            <div key={idx} className="border-b border-gray-200 dark:border-gray-700 pb-3">
              <p className="font-semibold text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                Q: {item.q}
              </p>
              <p className="text-gray-600 dark:text-gray-300 ml-5 text-sm sm:text-base">
                A: {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDeatiles;
