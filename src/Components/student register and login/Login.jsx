// src/Components/student register and login/Login.jsx
import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {


  const [data, setData] = useState({
    email: '', // Changed from name to email to match backend
    password: '',
  });

  const [error, setError] = useState('');

  const navigate = useNavigate();

  const { email, password } = data;

  const handleChange = (e) => {
    const { value, name } = e.target;
    setData({ ...data, [name]: value });
  };

  const intoAdminPage=()=>{
    navigate('/admin/login')
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:8080/student/login', { email, password});
      
      console.log(response);
      

      if (response.data.statusCode === 202) { // HttpStatus.ACCEPTED
        localStorage.setItem('sid', response.data.data.sid); // Store student ID
        setData({ email: '', password: '' });
        setError('');
        navigate('/'); // Navigate to homepage
      } else {
        setError(response.data.msg || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.msg || 'Invalid credentials or server error.');
      console.error(err);
    }
  };

  return (
    <section className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-96 border border-gray-300"
      >
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Student Login
        </h1>
        {error && <div className="mb-4 text-red-500 text-center">{error}</div>}
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Password</label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>
        <div className="text-center flex flex-col gap-2">
          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300 w-full"
          >
            Login
          </button>
          
          <button onClick={intoAdminPage} className="hover:text-red-700 w-full  text-end">Are You Admin?</button>
          
        </div>
        
      </form>
    </section>
  );
};

export default Login;