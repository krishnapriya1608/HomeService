import React, { useState } from "react";
import headerImage from "../assets/images/repair.png"; // Replace with any header image
import { motion } from "framer-motion";

function Sidebar() {
  // Dummy user data
  const [user, setUser] = useState({
    name: "Krishna Priya",
    email: "krishna@example.com",
    phone: "+91 9876543210",
    address: "123, MG Road, Kochi, Kerala",
  });

  // Dummy bookings
  const bookings = [
    { id: 1, service: "Plumbing", provider: "John Doe", date: "2025-12-01", status: "Completed" },
    { id: 2, service: "Cleaning", provider: "Mary Jane", date: "2025-12-05", status: "Pending" },
  ];

  // Dummy favorite providers
  const favorites = [
    { id: 1, name: "John Doe", service: "Plumbing" },
    { id: 2, name: "Mary Jane", service: "Cleaning" },
  ];

  // Form state for editing user info
  const [formData, setFormData] = useState({
    name: user.name,
    phone: user.phone,
    address: user.address,
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ ...user, ...formData });
    toast.success("Profile updated!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });
  };

  return (
    <div className="min-h-screen bg-black font-sans text-white">
      {/* Header */}
      <div
        className="relative w-full h-[300px] bg-cover bg-center"
        style={{ backgroundImage: `url(${headerImage})` }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <h1
          style={{ fontFamily: "Rubik Wet Paint, system-ui" }}
          className="absolute text-5xl font-bold top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-center"
        >
          User Profile
        </h1>
      </div>

      {/* Description */}
      <motion.div
        className="max-w-3xl mx-auto mt-10 p-6 rounded-xl mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ fontFamily: "Cormorant, serif" }}
          className="text-xl font-semibold mb-3 text-center text-gray-100"
        >
          Welcome, {user.name}!
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ fontFamily: "Underdog, system-ui" }}
          className="text-gray-100 mt-6 leading-relaxed text-center"
        >
          Manage your bookings, update your profile, and keep track of your favorite service providers all in one place.
        </motion.p>
      </motion.div>

      {/* Profile Update Form */}
      <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-6 rounded-xl shadow-md bg-slate-900 mb-10">
        <h2 className="text-lg font-semibold mb-4 !text-gray-100" style={{ fontFamily: "Underdog, system-ui" }}>
          Update Your Profile
        </h2>

        <label className="block font-medium text-gray-100 mb-1">Full Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 mb-4 rounded border border-gray-300 text-black"
        />

        <label className="block font-medium text-gray-100 mb-1">Phone</label>
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-2 mb-4 rounded border border-gray-300 text-black"
        />

        <label className="block font-medium text-gray-100 mb-1">Address</label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          className="w-full p-2 mb-4 rounded border border-gray-300 text-black"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Save Changes
        </button>
      </form>

      {/* Booking History */}
      <div className="max-w-xl mx-auto p-6 rounded-xl bg-slate-800 mb-10">
        <h2 className="text-lg font-semibold mb-4">Booking History</h2>
        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <ul className="space-y-2">
            {bookings.map((b) => (
              <li key={b.id} className="flex justify-between items-center border p-2 rounded bg-slate-700">
                <div>
                  <p><strong>{b.service}</strong></p>
                  <p className="text-sm">{b.provider}</p>
                  <p className="text-sm">{b.date}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${b.status === "Completed" ? "bg-green-200 text-green-900" : "bg-yellow-200 text-yellow-900"
                  }`}>
                  {b.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Favorite Providers */}
      <div className="max-w-xl mx-auto p-6 rounded-xl bg-slate-800 mb-10">
        <h2 className="text-lg font-semibold mb-4">Favorite Providers</h2>
        {favorites.length === 0 ? (
          <p>No favorites yet.</p>
        ) : (
          <ul className="space-y-2">
            {favorites.map((f) => (
              <li key={f.id} className="flex justify-between items-center border p-2 rounded bg-slate-700">
                <div>
                  <p><strong>{f.name}</strong></p>
                  <p className="text-sm">{f.service}</p>
                </div>
                <button className="px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600">
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Sidebar;
