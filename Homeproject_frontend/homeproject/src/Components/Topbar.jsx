// components/Topbar.jsx
import React, { useState } from "react";
import { FaBell, FaUserCircle, FaSignOutAlt } from "react-icons/fa";

function Topbar() {
  const [showProfile, setShowProfile] = useState(false);

  const user = {
    name: "Krishna Priya",
    email: "krishna@example.com",
  };

  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6 relative">
      
      {/* Left */}
      <h1 className="text-xl font-semibold text-gray-700">
        Hi, {user.name} 
      </h1>

      {/* Right */}
      <div className="flex items-center gap-6">
        <FaBell className="text-xl text-gray-600 cursor-pointer" />

        {/* Profile */}
        <div className="relative">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setShowProfile(!showProfile)}
          >
            <FaUserCircle className="text-3xl text-gray-600" />
            <span className="text-gray-700 font-medium">
              {user.name}
            </span>
          </div>

          {/* Dropdown */}
          {showProfile && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded shadow-lg border z-50">
              <div className="p-4 border-b">
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>

              <button className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-left">
                <FaUserCircle />
                View Profile
              </button>

              <button className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-left text-red-600">
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Topbar;
