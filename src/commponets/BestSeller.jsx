import React, { useEffect, useState } from 'react';
import products from './../assets/product.json/all .json'
import BestProductCard from './BestProductCard';


const BestSeller = () => {
    const [seller, setSeller] = useState([])
    useEffect(() => {
        const allSeller = products.filter((item) => (item.bestSeller))
        setSeller(allSeller.slice(0, 5))
    }, [])
    return (
        <div className='bg-white'>
            <h2 className='text-3xl text-center text-black pt-10 mb-6 font-bold'>_BEST SELLER_</h2>
            <p className='text-center text-gray-600 max-w-2xl mx-auto'>
                Explore our best-selling products that our customers love the most.
                From timeless classics to trendy essentials, these top-rated pieces combine
                quality, comfort, and style — making them must-haves in every wardrobe.
            </p>
             <div className=' w-11/12 mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
                {
                    seller.map(item => <BestProductCard key={item.id} item={item}></BestProductCard>)
                }
            </div>


        </div>
    );
};

export default BestSeller;