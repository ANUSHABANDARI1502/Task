import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(stored);
  }, []);

  const removeFromCart = (index) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className='p-4'>
      <h1 className='text-2xl font-bold mb-4'>Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>No items in cart. <Link to='/' className='text-blue-600'>Shop now</Link>.</p>
      ) : (
        <>
          <ul className='space-y-4'>
            {cartItems.map((item, idx) => (
              <li key={idx} className='border p-2 rounded'>
                <h2 className='font-semibold'>{item.name}</h2>
                <p>₹{item.price}</p>
                {item.customDesign && <img src={item.customDesign} alt='Custom' className='w-32 mt-2' />}
                <button
                  onClick={() => removeFromCart(idx)}
                  className='mt-2 px-3 py-1 bg-red-600 text-white text-sm rounded'
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className='mt-6 font-semibold'>Total: ₹{total}</div>
          <button className='mt-2 bg-green-600 text-white px-4 py-2 rounded'>Checkout</button>
        </>
      )}
    </div>
  );
};

export default CartPage;
