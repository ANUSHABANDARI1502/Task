import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('user', JSON.stringify(res.data));
      navigate('/');
    } catch (err) {
      alert('Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className='p-4 max-w-md mx-auto'>
      <h1 className='text-xl font-bold mb-4'>Login</h1>
      <input type='email' placeholder='Email' value={email} onChange={e => setEmail(e.target.value)} className='border p-2 w-full mb-2' />
      <input type='password' placeholder='Password' value={password} onChange={e => setPassword(e.target.value)} className='border p-2 w-full mb-2' />
      <button type='submit' className='bg-blue-600 text-white px-4 py-2'>Login</button>
    </form>
  );
}

export default LoginPage;
