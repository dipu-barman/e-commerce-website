import React, { useEffect, useState } from 'react';
import products from './../assets/product.json/all .json'
import BestProductCard from './BestProductCard';

const BestProduct = () => {
    // console.log(product)
    const [product, setProduct] = useState([])
    useEffect(() => {
        setProduct(products.slice(0, 10))
    }, [])
    const handelmore =()=>{
         setProduct(products.slice(10,30))
    }

    return (
        <div className='bg-white pt-6'>
            <h2 className='text-3xl text-center text-black mb-5 font-bold'>LATEST COLLECTION</h2>
           <p className='text-center mb-8 text-gray-600 max-w-2xl mx-auto'>
  Discover our newest arrivals featuring the latest trends and designs. 
  From stylish apparel to must-have accessories, our latest collection is curated 
  to elevate your wardrobe and keep you ahead in fashion. Explore and find your perfect style today!
</p>
            <div className=' w-11/12 mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
                {
                    product.map(item => <BestProductCard key={item.id} item={item}></BestProductCard>)
                }
            </div>
            <div className='text-center mt-8'>
                <button onClick={()=>handelmore()} className='btn btn-primary'>
                    See more..
                 </button>
            </div>


        </div>
    );
};

export default BestProduct;