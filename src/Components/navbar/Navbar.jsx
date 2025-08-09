import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const sid = localStorage.getItem('sid');
  const adminId = localStorage.getItem('adminId');
  const navigate = useNavigate();
  const [isLoginHovered, setIsLoginHovered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    if (sid) localStorage.removeItem('sid');
    if (adminId) localStorage.removeItem('adminId');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md h-[60px] flex justify-between items-center px-4 sm:px-12">
      
      <div className="w-[10%] h-[80%] flex items-center">
        <span className="text-xl font-bold text-blue-600">SMS</span>
      </div>

      <button
        className="sm:hidden text-gray-700 focus:outline-none"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        ☰ 
      </button>

      <div className={`w-full sm:w-[80%] ${isMenuOpen ? 'block' : 'hidden'} sm:block`}>
        <ul className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 font-semibold text-gray-700 absolute sm:static top-16 left-0 w-full sm:w-auto bg-white sm:bg-transparent p-4 sm:p-0 shadow-md sm:shadow-none">
          <li>
            <Link
              to="/"
              className="hover:text-blue-600 transition duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          {adminId ? (
            <>
              <li>
                <Link
                  to="/admin/home"
                  className="hover:text-blue-600 transition duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Admin Dashboard
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="text-blue-600 hover:text-blue-800 transition duration-200 focus:outline-none"
                >
                  Logout
                </button>
              </li>
            </>
          ) : sid ? (
            <>
              <li>
                <Link
                  to="/profile"
                  className="hover:text-blue-600 transition duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Profile
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="text-blue-600 hover:text-blue-800 transition duration-200 focus:outline-none"
                >
                  Logout
                </button>
              </li>
              <li>
                  <Link
                      to="/studentcources"
                  >
                    Student Cources
                        
                  </Link>
                    
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/register"
                  className="hover:text-blue-600 transition duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </li>
              <li
                className="relative"
                onMouseEnter={() => setIsLoginHovered(true)}
                onMouseLeave={() => setIsLoginHovered(false)}
                onFocus={() => setIsLoginHovered(true)}
                onBlur={() => setIsLoginHovered(false)}
              >
                <Link
                  to="/login"
                  className="hover:text-blue-600 transition duration-200"
                  tabIndex={0}
                >
                  Login
                </Link>
                {isLoginHovered && (
                  <ul className="absolute left-0 mt-2 w-40 bg-white shadow-lg rounded-lg border border-gray-200 z-10">
                    <li>
                      <Link
                        to="/login"
                        className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition duration-200"
                        onClick={() => {
                          setIsLoginHovered(false);
                          setIsMenuOpen(false);
                        }}
                      >
                        Student Login
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/admin/login"
                        className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition duration-200"
                        onClick={() => {
                          setIsLoginHovered(false);
                          setIsMenuOpen(false);
                        }}
                      >
                        Admin Login
                      </Link>
                    </li>
                    
                  </ul>
                )}
              </li>
            </>
          )}
        </ul>
      </div>
      
    </nav>
  );
};

export default Navbar;