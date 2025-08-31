import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className='p-4'>
      <h1 className='text-2xl font-bold mb-4'>All Products</h1>
      <div className='grid grid-cols-2 gap-4'>
        {products.map(product => (
          <div key={product._id} className='border rounded p-2'>
            <img src={product.image} className='w-full h-40 object-cover' />
            <h2 className='font-semibold'>{product.name}</h2>
            <p>₹{product.price}</p>
            <Link to={`/product/${product._id}`} className='text-blue-600'>View</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
