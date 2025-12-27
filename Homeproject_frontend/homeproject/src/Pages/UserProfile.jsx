import React from "react";
import { useNavigate } from "react-router-dom";
import userImg from "../assets/images/person3.jpeg"; // optional avatar

function UserProfile() {
  const navigate = useNavigate();

  // Get user info from localStorage
  const user = JSON.parse(localStorage.getItem("user")); 
  // Example user object: { username, email }

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">
        
        {/* Profile Image */}
        <div className="flex justify-center">
          <img
            src={userImg}
            alt="User"
            className="w-24 h-24 rounded-full border-4 border-blue-500"
          />
        </div>

        {/* User Info */}
        <div className="text-center mt-4">
          <h2 className="text-2xl font-bold text-gray-800">
            {user?.username || "User"}
          </h2>
          <p className="text-gray-500">{user?.email}</p>
        </div>

        {/* Actions */}
        <div className="mt-6 space-y-3">
          <button
            onClick={() => navigate("/book")}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
          >
            My Bookings
          </button>

          <button
            onClick={handleLogout}
            className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
