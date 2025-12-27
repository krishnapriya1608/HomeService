import React, { useState } from "react";

function UserProfile() {
  // Dummy data for demo
  const [user, setUser] = useState({
    name: "Krishna Priya",
    email: "krishna@example.com",
    phone: "+91 9876543210",
    address: "123, MG Road, Kochi, Kerala",
  });

  const bookings = [
    {
      id: 1,
      service: "Plumbing",
      provider: "John Doe",
      date: "2025-12-01",
      status: "Completed",
    },
    {
      id: 2,
      service: "Cleaning",
      provider: "Mary Jane",
      date: "2025-12-05",
      status: "Pending",
    },
  ];

  const favorites = [
    { id: 1, name: "John Doe", service: "Plumbing" },
    { id: 2, name: "Mary Jane", service: "Cleaning" },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">User Profile</h1>

      {/* Basic Info */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Address:</strong> {user.address}</p>
        <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Edit Info
        </button>
      </div>

      {/* Booking History */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Booking History</h2>
        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <ul className="space-y-3">
            {bookings.map((b) => (
              <li key={b.id} className="border p-4 rounded flex justify-between items-center">
                <div>
                  <p><strong>Service:</strong> {b.service}</p>
                  <p><strong>Provider:</strong> {b.provider}</p>
                  <p><strong>Date:</strong> {b.date}</p>
                </div>
                <span className={`px-3 py-1 rounded-full ${
                  b.status === "Completed"
                    ? "bg-green-200 text-green-800"
                    : "bg-yellow-200 text-yellow-800"
                }`}>
                  {b.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Favorite Providers */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Favorite Providers</h2>
        {favorites.length === 0 ? (
          <p>No favorite providers.</p>
        ) : (
          <ul className="space-y-3">
            {favorites.map((f) => (
              <li key={f.id} className="border p-4 rounded flex justify-between items-center">
                <div>
                  <p><strong>Name:</strong> {f.name}</p>
                  <p><strong>Service:</strong> {f.service}</p>
                </div>
                <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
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

export default UserProfile;
