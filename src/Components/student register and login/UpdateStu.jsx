import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const UpdateStu = () => {
  const sid = localStorage.getItem('sid');
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: '',
    address: '',
    mobileNumber: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (!sid) {
      navigate('/login');
      return;
    }

    const fetchUser = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/student/find/${sid}`);
        if (response.data.statusCode === 202) {
          const { name, address, mobileNumber } = response.data.data;
          setData({ name, address, mobileNumber });
        } else {
          setError(response.data.msg || 'Failed to fetch student data.');
        }
      } catch (err) {
        setError(err.response?.data?.msg || 'Server error.');
        console.error(err);
      }
    };
    fetchUser();
  }, [sid, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:8080/student/update`, {
        sid,
        ...data,
      });
      if (response.data.statusCode === 202) {
        alert('Profile updated successfully!');
        navigate('/profile');
      } else {
        setError(response.data.msg || 'Failed to update profile.');
      }
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to update profile.');
      console.error(err);
    }
  };

  if (!sid) return null;

  return (
    <section className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-96 border border-gray-300">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Update Your Profile
        </h1>
        {error && <div className="mb-4 text-red-500 text-center">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Name</label>
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Email</label>
            <input
              type="email"
              value={data.email }
              readOnly
              className="border border-gray-300 rounded-lg px-3 py-2 w-full bg-gray-100 cursor-not-allowed"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Address</label>
            <input
              type="text"
              name="address"
              value={data.address}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Mobile Number</label>
            <input
              type="tel"
              name="mobileNumber"
              value={data.mobileNumber}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300 w-full"
            >
              Update
            </button>
          </div>
        </form>
        <div className="text-center mt-4">
          <button
            onClick={() => navigate('/profile')}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition duration-300 w-full"
          >
            Back to Profile
          </button>
        </div>
      </div>
    </section>
  );
};

export default UpdateStu;