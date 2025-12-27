import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import userImg from "../assets/images/person3.jpeg";
import Discussion from "../Components/Discussion";

function Profile() {
  const navigate = useNavigate();

  // User, Theme, Editing
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [isEditing, setIsEditing] = useState(false);
  const [tempProfile, setTempProfile] = useState({ name: "", image: null });

  // Discussion & Bookings
  const [showDiscussion, setShowDiscussion] = useState(false);
  const [showBookings, setShowBookings] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);

  // Fetch user profile
  useEffect(() => {
    const access_token = localStorage.getItem("access_token");
    if (!access_token) return;

    fetch("http://localhost:8000/api/accounts/profile/", {
      headers: { Authorization: `Bearer ${access_token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setTempProfile({ name: data.username, image: data.image || null });
      })
      .catch(console.error);
  }, []);

  // Fetch user bookings
  useEffect(() => {
    const access_token = localStorage.getItem("access_token");
    if (!access_token) return;

    const fetchBookings = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/my-bookings/", {
          headers: { Authorization: `Bearer ${access_token}` },
        });
        const data = await res.json();
        setBookings(data);
      } catch (err) {
        console.error("Failed to fetch bookings", err);
      } finally {
        setLoadingBookings(false);
      }
    };

    fetchBookings();
  }, []);

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  // Handlers
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setTempProfile({ ...tempProfile, image: file });
  };

  const handleSaveProfile = async () => {
    const access_token = localStorage.getItem("access_token");
    if (!access_token) return;

    // Replace spaces in username
    const username = tempProfile.name.replace(/\s+/g, "_");

    // Validate username
    const validUsername = /^[\w.@+-]+$/;
    if (!validUsername.test(username)) {
      alert("Username can only contain letters, numbers, and @ . + - _ characters.");
      return;
    }

    const formData = new FormData();
    formData.append("username", username);

    // Append image only if it's a new file
    if (tempProfile.image instanceof File) {
      formData.append("profile_pic", tempProfile.image);
    }

    try {
      const res = await fetch("http://localhost:8000/api/accounts/profile/", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${access_token}`,
          // Note: Do NOT set Content-Type for FormData, the browser handles it
        },
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        console.error("Error updating profile", errData);
        return;
      }

      const data = await res.json();
      setUser(data); // Update user info in state
      setIsEditing(false);
    } catch (err) {
      console.error("Profile update failed", err);
    }
  };



  const handleCancelEdit = () => {
    setTempProfile({ name: user.username, image: user.image || null });
    setIsEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  return (
    <div className="h-screen bg-[#1A1C30] overflow-hidden flex items-center justify-center p-6 text-white">
      {!showDiscussion ? (
        <div className="w-[420px] overflow-hidden bg-[rgb(70,93,169)] rounded-[31px] p-6 shadow-xl">
          {/* NAVBAR */}
          <nav className="mb-5">
            <ul className="flex justify-between text-sm font-semibold">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Service", path: "/categories" },
                { name: "Contact", path: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link style={{ fontFamily: "Cormorant, serif" }}

                    to={item.path} className="text-white text-decoration-none hover:text-gray-200">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* THEME TOGGLE */}
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              className="text-xs bg-[rgb(105,137,185)] px-3 py-1 rounded-full hover:opacity-90"
            >
              {theme === "dark" ? "☀ Light" : "🌙 Dark"}
            </button>
          </div>

          {/* PROFILE IMAGE */}
          <div className="flex flex-col items-center">
            <img
              src={
                isEditing && tempProfile.image instanceof File
                  ? URL.createObjectURL(tempProfile.image)
                  : user.profile_pic || userImg
              }
              alt="profile"
              className="w-24 h-24 rounded-full border-4 border-[rgb(105,137,185)] object-cover"
            />

            {isEditing && (
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="mt-2 text-sm border-1 border-light rounded-md p-2 text-black"
              />
            )}
          </div>

          {/* USER INFO */}
          <div className="text-center mt-4">
            {isEditing ? (
              <input
                value={tempProfile.name}
                onChange={(e) =>
                  setTempProfile({ ...tempProfile, name: e.target.value })
                }
                className="w-full px-3 py-2 border-1 border-light rounded-md text-black"
                placeholder="Enter your name"
              />
            ) : (
              <>
                <h3 style={{ fontFamily: "Cormorant, serif" }}
                  className="text-lg font-medium">{user.username}</h3>
                <p style={{ fontFamily: "Cormorant, serif" }}
                  className="text-sm text-gray-300">{user.email}</p>
                {/* <p style={{ fontFamily: "Cormorant, serif" }}
                  className="text-sm text-gray-300">
                  Admin: {user.is_service_admin ? "Yes" : "No"} | Approved:{" "}
                  {user.is_admin_approved ? "Yes" : "No"}
                </p> */}
                {user.phone && <p style={{ fontFamily: "Cormorant, serif" }}
                  className="text-sm text-gray-300">Phone: {user.phone}</p>}
              </>
            )}
          </div>

          {/* EDIT / SAVE BUTTONS */}
          <div className="mt-4 flex gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleSaveProfile}
                  className="w-full bg-green-500 py-2 rounded-md hover:bg-green-600"
                  style={{ fontFamily: "Cormorant, serif" }}

                >
                  Save
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="w-full bg-gray-400 py-2 rounded-md hover:bg-gray-500"
                  style={{ fontFamily: "Cormorant, serif" }}

                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="w-full bg-[rgb(105,137,185)] py-2 rounded-md hover:opacity-90"
                style={{ fontFamily: "Cormorant, serif" }}

              >
                Edit Profile
              </button>
            )}
          </div>

          {/* ACTIONS */}
          <div className="mt-6 space-y-3">
            <button
              onClick={() => setShowBookings((prev) => !prev)}
              className="w-full bg-[rgb(105,137,185)] py-2 rounded-md font-semibold hover:opacity-90"
              style={{ fontFamily: "Cormorant, serif" }}

            >
              {showBookings ? "Hide Bookings" : "My Bookings"}
            </button>

            <button
              onClick={() => setShowDiscussion(true)}
              className="w-full bg-purple-500 py-2 rounded-md font-semibold hover:bg-purple-600"
              style={{ fontFamily: "Cormorant, serif" }}

            >
              View Discussion Forum
            </button>

            <button
              onClick={handleLogout}
              className="w-full bg-red-500 py-2 rounded-md font-semibold hover:bg-red-600"
              style={{ fontFamily: "Cormorant, serif" }}

            >
              Logout
            </button>
          </div>

          {/* USER BOOKINGS */}
          {showBookings && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">My Bookings</h3>
              {loadingBookings ? (
                <p>Loading bookings...</p>
              ) : bookings.length === 0 ? (
                <p>No bookings yet.</p>
              ) : (
                <ul className="space-y-3">
                  {bookings.map((b) => (
                    <li
                      key={b.id}
                      className="p-3 bg-[rgb(105,137,185)] rounded-md"
                    >
                      <p>
                        <strong>Service:</strong> {b.service.name}
                      </p>
                      <p>
                        <strong>Date:</strong> {b.date} <strong>Time:</strong>{" "}
                        {b.time}
                      </p>
                      <p>
                        <strong>Status:</strong> {b.status || "Pending"}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="w-[90%] max-w-4xl">
          <button
            onClick={() => setShowDiscussion(false)}
            className="mb-4 px-4 py-2 bg-gray-500 rounded hover:bg-gray-600"
          >
            Back to Profile
          </button>
          <Discussion />
        </div>
      )}
    </div>
  );
}

export default Profile;
