import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import java from '../assets/images/java.webp';
import python from '../assets/images/python.jpg';
import sql from '../assets/images/sql.avif';
import reactjs from '../assets/images/reactjs.jpg';

const StudentCources = () => {
  const navigate = useNavigate();
  const sid = localStorage.getItem('sid');
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState('');
  const [loadingRemoveId, setLoadingRemoveId] = useState(null);

  useEffect(() => {
    if (!sid) {
      navigate('/login');
      return;
    }

    const fetchCourses = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/student/getAllCoursesOfStudent/${sid}`);
        console.log('Student courses response:', response.data);
        if (response.status === 200 && Array.isArray(response.data)) {
          setCourses(response.data);
          setError('');
          console.log('Student courses set:', response.data);
        } else {
          setError('No enrolled courses found.');
          setCourses([]);
        }
      } catch (err) {
        const errorMsg = err.response?.status === 404 ? 'No enrolled courses found.' :
                         err.response?.data?.message || err.message || 'Failed to fetch courses.';
        setError(errorMsg);
        setCourses([]);
        console.error('Fetch student courses error:', err);
      }
    };
    fetchCourses();
  }, [sid, navigate]);

  const handleRemove = async (cid) => {
    if (!sid) {
      navigate('/login');
      return;
    }

    setLoadingRemoveId(cid);
    try {
      const response = await axios.put(`http://localhost:8080/student/removeCourseFromStudent/${sid}/${cid}`);
      if (response.data.statusCode === 202) {
        setCourses(courses.filter(course => course.cid !== cid));
        alert('Course removed successfully!');
      } else {
        alert(response.data.msg || 'Failed to remove course.');
      }
    } catch (err) {
      alert(err.response?.data?.msg || 'Failed to remove course.');
      console.error('Remove course error:', err);
    } finally {
      setLoadingRemoveId(null);
    }
  };

  return (
    <section className="flex items-center justify-center flex-col min-h-screen bg-gray-100 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-700">Your Enrolled Courses</h1>
      {error && <div className="mb-4 text-red-500 text-center">{error}</div>}
      <aside className="max-w-7xl mx-auto px-[20px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 ">
        {courses.length > 0 ? (
          courses.map((course, index) => (
            <div key={course.cid} className="flex items-center justify-center flex-col gap-2 border p-4 rounded-lg bg-white shadow-sm">
              <img
                src={[java, python, sql, reactjs][index % 4] || '/fallback.jpg'}
                alt={`Course ${course.name}`}
                className="h-[150px] w-[150px] rounded-2xl border object-cover"
                />
              <h1 className="font-semibold text-lg">{course.name}</h1>
              <p>Cost: ${course.cost}</p>
              <p>Duration: {course.duration}</p>
              <button
                onClick={() => handleRemove(course.cid)}
                className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                disabled={loadingRemoveId === course.cid}
              >
                {loadingRemoveId === course.cid ? 'Removing...' : 'Remove Course'}
              </button>
            </div>
          ))
        ) : (
          <p className="text-center col-span-4 text-gray-600">No courses enrolled.</p>
        )}
      </aside>
      <div className="text-center mt-6">
        <button
          onClick={() => navigate('/')}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300"
        >
          Back to Home
        </button>
      </div>
    </section>
  );
};

export default StudentCources;