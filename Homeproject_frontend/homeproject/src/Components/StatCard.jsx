
import React from "react";

function StatCard({ user = {}, bookings = [], favorites = [] }) {
  return (
    <div className="min-w-sm bg-white rounded-lg shadow p-6">
      {/* Personal Info */}
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">Personal Information</h2>
        <p><strong>Name:</strong> {user.name || "N/A"}</p>
        <p><strong>Email:</strong> {user.email || "N/A"}</p>
        <p><strong>Phone:</strong> {user.phone || "N/A"}</p>
        <p><strong>Address:</strong> {user.address || "N/A"}</p>
      </div>

      {/* Booking Summary */}
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">Booking Summary</h2>
        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <ul className="space-y-2">
            {bookings.map((b) => (
              <li
                key={b.id}
                className="flex justify-between items-center border p-3 rounded bg-gray-100"
              >
                <div>
                  <p className="text-sm font-semibold">{b.service}</p>
                  <p className="text-xs">{b.provider}</p>
                  <p className="text-xs">{b.date}</p>
                </div>
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    b.status === "Completed"
                      ? "bg-green-200 text-green-900"
                      : "bg-yellow-200 text-yellow-900"
                  }`}
                >
                  {b.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Favorite Providers */}
      <div>
        <h2 className="text-xl font-bold mb-2">Favorite Providers</h2>
        {favorites.length === 0 ? (
          <p>No favorites yet.</p>
        ) : (
          <ul className="space-y-2">
            {favorites.map((f) => (
              <li
                key={f.id}
                className="flex justify-between items-center border p-3 rounded bg-gray-100"
              >
                <div>
                  <p className="text-sm font-semibold">{f.name}</p>
                  <p className="text-xs">{f.service}</p>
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

export default StatCard;
