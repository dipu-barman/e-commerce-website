import React, { useEffect, useState } from 'react';
import products from "../assets/product.json/all .json";
import BestProductCard from './BestProductCard';

const RealatedProduct = ({ category, subcategory, collection }) => {
  const [realted, setrealted] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      let productCopy = products.slice();
      productCopy = productCopy.filter(item => category === item.category);
      productCopy = productCopy.filter(item => subcategory === item.subcategory);
      productCopy = productCopy.filter(item => collection === item.collection);
      setrealted(productCopy.slice(0, 5));
    }
  }, [category, subcategory, collection]);

  return (
    <div className="mt-10 w-full">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-100 text-center lg:text-left">
        Related Products
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
        {realted.map((item) => (
          <BestProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default RealatedProduct;
