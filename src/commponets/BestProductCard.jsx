import React from 'react';
import { Link } from 'react-router-dom';

const BestProductCard = ({item}) => {
    // console.log(item)
    const {id,image,name,price} =item
    return (
        <div>
            <Link to={`/product/${id}`}>
            <div>
            <img className='w-72 h-56' src={image} alt="" />
            </div>
            <p className=' text-gray-600'>{name}</p>
            <p className=' text-gray-600'>${price}</p>
            </Link>
        </div>
    );
};

export default BestProductCard;