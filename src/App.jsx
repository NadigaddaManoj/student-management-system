import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Components/navbar/Navbar';
import HomePage from './Components/home/HomePage';
import Register from './Components/student register and login/Register';
import Login from './Components/student register and login/Login';
import Profile from './Components/student register and login/Profile';
import AdminLogin from './Components/admin/AdminLogin';
import AdminHome from './Components/admin/AdminHome';
import AddCourse from './Components/admin/AddCourse';
import UpdateStu from './Components/student register and login/UpdateStu';
import  StudentCources  from './Components/student register and login/StudentCources';
import UpdateCourse from './Components/admin/UpdateCourse';

// PrivateRoute for admin routes
const AdminPrivateRoute = ({ children }) => {
  const adminId = localStorage.getItem('adminId');
  return adminId ? children : <Navigate to="/admin/login" />;
};

// PrivateRoute for student routes
const StudentPrivateRoute = ({ children }) => {
  const sid = localStorage.getItem('sid');
  return sid ? children : <Navigate to="/login" />;
};

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/profile"
          element={
            <StudentPrivateRoute>
              <Profile />
            </StudentPrivateRoute>
          }
        />
        <Route
          path="/updateprofile"
          element={
            <StudentPrivateRoute>
              <UpdateStu />
            </StudentPrivateRoute>
          }
        />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/home"
          element={
            <AdminPrivateRoute>
              <AdminHome />
            </AdminPrivateRoute>
          }
        />
        <Route
          path="/admin/add-course"
          element={
            <AdminPrivateRoute>
              <AddCourse />
            </AdminPrivateRoute>
          }
        />
      <Route path='/studentcources' element={<StudentCources/>}/>
      <Route path='/updatecourse' element={<UpdateCourse/>}/>
      </Routes>
    </BrowserRouter>
  );
};

export default App;