import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', { email, password });
      alert('Registered successfully! Now login.');
      navigate('/login');
    } catch (err) {
      alert('Registration failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className='p-4 max-w-md mx-auto'>
      <h1 className='text-xl font-bold mb-4'>Register</h1>
      <input type='email' placeholder='Email' value={email} onChange={e => setEmail(e.target.value)} className='border p-2 w-full mb-2' />
      <input type='password' placeholder='Password' value={password} onChange={e => setPassword(e.target.value)} className='border p-2 w-full mb-2' />
      <button type='submit' className='bg-green-600 text-white px-4 py-2'>Register</button>
    </form>
  );
}

export default RegisterPage;
