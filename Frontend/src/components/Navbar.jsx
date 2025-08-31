import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <nav className='flex justify-between items-center p-4 bg-gray-800 text-white'>
      <Link to='/' className='text-xl font-bold'>ClothPrint</Link>
      <div className='space-x-4'>
        <Link to='/'>Home</Link>
        <Link to='/cart'>Cart</Link>
        {user ? (
          <>
            <span>Welcome, {user.user.name}</span>
          </>
        ) : (
          <>
            <Link to='/login'>Login</Link>
            <Link to='/register'>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
