import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import java from '../assets/images/java.webp';
import python from '../assets/images/python.jpg';
import sql from '../assets/images/sql.avif';
import reactjs from '../assets/images/reactjs.jpg';

const AdminHome = () => {
  const navigate = useNavigate();
  const adminId = localStorage.getItem('adminId');
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!adminId) {
      navigate('/admin/login');
      return;
    }

    const fetchCourses = async () => {
      try {
        const response = await axios.get('http://localhost:8080/course/getallcourses');
        setCourses(response.data);
        setError('');
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to fetch courses.');
        console.error(err);
      }
    };
    fetchCourses();
  }, [adminId, navigate]);

  const deleteCourse = async (cid) => {
    try {
      const response = await axios.delete(`http://localhost:8080/course/delete/${cid}`);
      if (response.data.statusCode === 202) {
        setCourses(courses.filter((course) => course.cid !== cid));
        setError('');
        alert('Course deleted successfully!');
      } else {
        setError(response.data.msg || 'Failed to delete course.');
      }
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to delete course.');
      console.error(err);
    }
  };

  const UpdateCourse=async (cid)=>{
    localStorage.setItem("cid",cid)
    navigate('/updatecourse')

  }

  const addCourse = () => {
    navigate('/admin/add-course');
  };

  if (!adminId) return null;

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gray-100 py-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">Admin Dashboard - Manage Courses</h1>
      {error && <div className="mb-4 text-red-500 text-center">{error}</div>}
      <div className="text-center mb-6">
        <button
          onClick={addCourse}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300"
        >
          Add New Course
        </button>
      </div>
      <aside className="max-w-7xl mx-auto px-[20px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {courses.length > 0 ? (
          courses.map((course, index) => (
            <div key={course.cid} className="flex items-center justify-center flex-col gap-2 bg-white p-4 rounded-lg shadow-md border border-gray-300">
              <img
                src={[java, python, sql, reactjs][index % 4]}
                alt={`Course ${course.name}`}
                className="h-[150px] w-[150px] rounded-2xl border"
              />
              <h1 className="font-semibold">{course.name}</h1>
              <p>Cost: ${course.cost}</p>
              <p>Duration: {course.duration}</p>
              <aside className='flex gap-1'>
                <button
                onClick={() => deleteCourse(course.cid)}
                className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition duration-300"
              >
                Delete
              </button>
              <button
                onClick={()=>UpdateCourse(course.cid)}
                className='bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition duration-300'
              >
                update
              </button>
              </aside>
            </div>
          ))
        ) : (
          <p className="text-center col-span-4">No courses available.</p>
        )}
      </aside>
    </section>
  );
};

export default AdminHome;