import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
  const navigate = useNavigate();
  const sid = localStorage.getItem('sid');
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');
  const [image, setImage] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    if (!sid) {
      navigate('/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/student/find/${sid}`);
        if (response.data.statusCode === 202) {
          setStudent(response.data.data);
        } else {
          setError(response.data.msg || 'Failed to fetch profile.');
        }
      } catch (err) {
        setError(err.response?.data?.msg || 'Server error.');
        navigate('/login');
      }
    };
    fetchProfile();
  }, [sid, navigate]);

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
    setUploadError('');
    setUploadSuccess('');
  };

  const handleImageUpload = async (e) => {
    e.preventDefault();
    if (!image) {
      setUploadError('Please select an image to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('file', image);

    try {
      const response = await axios.put(`http://localhost:8080/student/uploadimage/${sid}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (response.data.statusCode === 202) {
        setUploadSuccess('Image uploaded successfully!');
        setImage(null);
        // Refresh profile data to reflect new image
        const profileResponse = await axios.get(`http://localhost:8080/student/find/${sid}`);
        if (profileResponse.data.statusCode === 202) {
          setStudent(profileResponse.data.data);
        }
      } else {
        setUploadError(response.data.msg || 'Image upload failed.');
      }
    } catch (err) {
      setUploadError(err.response?.data?.msg || 'Image upload failed.');
      console.error(err);
    }
  };

  const deleteImage = async () => {
    if (!student.img) {
      setDeleteError('No profile image to delete.');
      return;
    }

    try {
      const response = await axios.delete(`http://localhost:8080/student/removeimg/${sid}`);
      if (response.data.statusCode === 202) {
        setDeleteError('');
        alert('Profile image deleted successfully!');
        // Refresh profile data to update UI
        const profileResponse = await axios.get(`http://localhost:8080/student/find/${sid}`);
        if (profileResponse.data.statusCode === 202) {
          setStudent(profileResponse.data.data);
        }
      } else {
        setDeleteError(response.data.msg || 'Failed to delete image.');
      }
    } catch (err) {
      setDeleteError(err.response?.data?.msg || 'Failed to delete image.');
      console.error(err);
    }
  };

  if (!sid) return null;

  return (
    <section className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-96 border border-gray-300">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Student Profile
        </h1>
        {error && <div className="mb-4 text-red-500 text-center">{error}</div>}
        {student ? (
          <>
            {student.img && (
              <img
                src={`http://localhost:8080/student/fetchimage/${sid}`}
                alt="Profile"
                className="h-[150px] w-[150px] rounded-2xl border mx-auto mb-4 object-cover"
              />
            )}
            <p className="mb-4"><strong>Name:</strong> {student.name}</p>
            <p className="mb-4"><strong>Email:</strong> {student.email}</p>
            <p className="mb-4"><strong>Address:</strong> {student.address}</p>
            <p className="mb-4"><strong>Mobile Number:</strong> {student.mobileNumber}</p>
            <p className="mb-4"><strong>Courses:</strong> {student.course?.length > 0 ? student.course.map(c => c.name).join(', ') : 'None'}</p>
            <form onSubmit={handleImageUpload} className="mb-4">
              <div className="mb-4">
                <label className="block mb-2 font-semibold">Upload Profile Image</label>
                <input
                  type="file"
                  accept="image/jpeg,image/png"
                  onChange={handleImageChange}
                  className="border border-gray-300 rounded-lg px-3 py-2 w-full"
                />
              </div>
              {uploadError && <div className="mb-4 text-red-500 text-center">{uploadError}</div>}
              {uploadSuccess && <div className="mb-4 text-green-500 text-center">{uploadSuccess}</div>}
              {deleteError && <div className="mb-4 text-red-500 text-center">{deleteError}</div>}
              <div className="text-center flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300 w-1/2"
                  disabled={!image}
                >
                  Upload Image
                </button>
                <button
                  onClick={deleteImage}
                  className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition duration-300 w-1/2"
                  disabled={!student.img}
                >
                  Delete Image
                </button>
              </div>
            </form>
          </>
        ) : (
          <p>Loading...</p>
        )}
        <div className="text-center">
          <button
            onClick={() => navigate('/')}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300 w-full"
          >
            Back to Home
          </button>
          <button
            onClick={() => navigate('/updateprofile')}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300 w-full mt-2"
          >
            Update Profile
          </button>
        </div>
      </div>
    </section>
  );
};

export default Profile;