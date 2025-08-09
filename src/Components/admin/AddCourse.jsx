import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AddCourse = () => {
  const navigate = useNavigate();
  const adminId = localStorage.getItem('adminId');

  const [course, setCourse] = useState({
    name: '',
    cost: '',
    duration: '',
  });
  const [error, setError] = useState('');

  const { name, cost, duration } = course;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourse({ ...course, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/course/save', [course]);
      setCourse({ name: '', cost: '', duration: '' });
      setError('');
      alert('Course saved successfully!');
      navigate('/admin/home');
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to save course.');
      console.error(err);
    }
  };

  // Redirect to admin login if not authenticated
  if (!adminId) {
    navigate('/admin/login');
    return null;
  }

  return (
    <section className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-96 border border-gray-300"
      >
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Add New Course
        </h1>
        {error && <div className="mb-4 text-red-500 text-center">{error}</div>}
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Course Name</label>
          <input
            type="text"
            name="name"
            value={name}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Cost</label>
          <input
            type="number"
            name="cost"
            value={cost}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Duration</label>
          <input
            type="text"
            name="duration"
            value={duration}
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
            Submit
          </button>
        </div>
      </form>
    </section>
  );
};

export default AddCourse;