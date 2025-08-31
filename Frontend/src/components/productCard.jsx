import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className='border rounded p-2'>
      <img src={product.image} className='w-full h-40 object-cover mb-2' alt={product.name} />
      <h2 className='font-semibold'>{product.name}</h2>
      <p className='text-sm text-gray-600'>₹{product.price}</p>
      <Link to={`/product/${product._id}`} className='text-blue-600 text-sm'>View Details</Link>
    </div>
  );
};

export default ProductCard;

