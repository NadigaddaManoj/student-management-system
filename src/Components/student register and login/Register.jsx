// src/Components/student register and login/Register.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {

  const [data, setData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    mobileNumber: '', // Changed to match backend
  });

  const [error, setError] = useState('');

  const navigate = useNavigate();

  const { name, email, password, address, mobileNumber } = data;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/student/save', data);
      
      if (response.data.statusCode === 202) {
        alert('Registration successful! Please log in.');
        setData({
          name: '',
          email: '',
          password: '',
          address: '',
          mobileNumber: '',
        });
        setError('');
        navigate('/login');
      } else {
        setError(response.data.msg || 'Registration failed.');
      }
    } catch (err) {
      setError(err.response?.data?.msg || 'Server error.');
      console.error(err);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-center mt-6 text-blue-600">Student Register Form</h1>
      <section className="flex justify-center mt-6">
        <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-8 w-96 border border-gray-300">
          {error && <div className="mb-4 text-red-500 text-center">{error}</div>}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Name</label>
            <input
              type="text"
              name="name"
              onChange={handleChange}
              value={name}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              value={email}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              value={password}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Address</label>
            <input
              type="text"
              name="address"
              onChange={handleChange}
              value={address}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Mobile Number</label>
            <input
              type="tel"
              name="mobileNumber"
              onChange={handleChange}
              value={mobileNumber}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300"
            >
              Register
            </button>
          </div>
        </form>
      </section>
    </>
  );
};

export default Register;