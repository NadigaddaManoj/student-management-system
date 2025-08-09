import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import img1 from '../assets/images/hero_1.jpg';
import java from '../assets/images/java.webp';
import python from '../assets/images/python.jpg';
import sql from '../assets/images/sql.avif';
import reactjs from '../assets/images/reactjs.jpg';
import p1 from '../assets/images/person_1.jpg';
import p2 from '../assets/images/person_2.jpg';
import p3 from '../assets/images/person_3.jpg';
import p4 from '../assets/images/person_4.jpg';

const HomePage = () => {
  const navigate = useNavigate();
  const sid = localStorage.getItem('sid');
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState('');
  const [loadingCourseId, setLoadingCourseId] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get('http://localhost:8080/course/getallcourses');
        console.log('Courses response:', response.data);
        if (response.status === 200 && Array.isArray(response.data)) {
          setCourses(response.data);
          setError('');
          console.log('Courses set:', response.data);
        } else {
          setError('No courses found or invalid response.');
          setCourses([]);
        }
      } catch (err) {
        const errorMsg = err.response?.status === 404 ? 'No courses available.' : 
                         err.response?.data?.message || err.message || 'Failed to fetch courses.';
        setError(errorMsg);
        setCourses([]);
        console.error('Fetch courses error:', err);
      }
    };
    fetchCourses();
  }, []);

  const addCourse = async (cid) => {
    if (!sid) {
      alert('Please log in to enroll in a course.');
      navigate('/login');
      return;
    }

    setLoadingCourseId(cid);
    try {
      const response = await axios.put(`http://localhost:8080/student/addcoursetostudent/${sid}/${cid}`);
      if (response.data.statusCode === 202) {
        alert('Course enrolled successfully!');
      } else {
        alert(response.data.msg || 'Failed to enroll in course.');
      }
    } catch (err) {
      alert(err.response?.data?.msg || 'Failed to enroll in course.');
      console.error('Add course error:', err);
    } finally {
      setLoadingCourseId(null);
    }
  };

  return (
    <>
      <section className="flex items-center justify-center relative">
        <div
          className="h-[660px] w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${img1})` }}
        ></div>
        <h1 className="absolute text-center font-bold text-4xl text-white bg-black bg-opacity-50 px-4 py-2 rounded">
          Welcome To Our Institute
        </h1>
      </section>

      <section className="h-[200px] flex items-center justify-center">
        <h1 className="text-center font-bold text-4xl text-gray-700">
          All Software Courses Are Available Here
        </h1>
      </section>

      <section className="flex items-center justify-center flex-col py-8">
        <h1 className="text-3xl font-bold mb-6">Our Courses</h1>
        {error && <div className="mb-4 text-red-500 text-center">{error}</div>}
        <aside className="max-w-7xl mx-auto px-[20px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {courses.length > 0 ? (
            courses.map((course, index) => (
              <div key={course.cid} className="flex items-center justify-center flex-col gap-2 border p-1">
                <img
                  src={[java, python, sql, reactjs][index % 4]}
                  alt={`Course ${course.name}`}
                  className="h-[150px] w-[150px] rounded-2xl border"
                />
                <h1 className="font-semibold">{course.name}</h1>
                <p>Cost: ${course.cost}</p>
                <p>Duration: {course.duration}</p>
                <p>Do you want to learn this course?</p>
                <p>Then click on Add below</p>
                {sid ? (
                  <button
                    onClick={() => addCourse(course.cid)}
                    className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    disabled={loadingCourseId === course.cid}
                  >
                    {loadingCourseId === course.cid ? 'Enrolling...' : 'Add'}
                  </button>
                ) : (
                  <button
                    onClick={() => navigate('/login')}
                    className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300"
                  >
                    Login to Enroll
                  </button>
                )}
              </div>
            ))
          ) : (
            <p className="text-center col-span-4">No courses available.</p>
          )}
        </aside>
      </section>

      <section className="flex items-center justify-center flex-col py-8">
        <h1 className="text-3xl font-bold mb-6">Our Teachers</h1>
        <aside className="max-w-7xl mx-auto px-[20px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center justify-center flex-col gap-2">
            <img src={p1} alt="Teacher 1" className="h-[150px] w-[150px] rounded-2xl border" />
            <h1>ABC</h1>
            <h1>Expert In Java</h1>
          </div>
          <div className="flex items-center justify-center flex-col gap-2">
            <img src={p2} alt="Teacher 2" className="h-[150px] w-[150px] rounded-2xl border" />
            <h1>MNO</h1>
            <h1>Expert In Python</h1>
          </div>
          <div className="flex items-center justify-center flex-col gap-2">
            <img src={p3} alt="Teacher 3" className="h-[150px] w-[150px] rounded-2xl border" />
            <h1>XYZ</h1>
            <h1>Expert In SQL</h1>
          </div>
          <div className="flex items-center justify-center flex-col gap-2">
            <img src={p4} alt="Teacher 4" className="h-[150px] w-[150px] rounded-2xl border" />
            <h1>PQR</h1>
            <h1>Expert In React JS</h1>
          </div>
        </aside>
      </section>
      <section className="h-[200px] flex items-center justify-center">
        <h1 className="text-center font-bold text-4xl text-gray-700">
          We Are Here To Train You From Scratch
        </h1>
      </section>
    </>
  );
};

export default HomePage;