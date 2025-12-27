import React, { useEffect, useState } from "react";
import axios from "axios";

function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [userSearch, setUserSearch] = useState("");
  const [serviceSearch, setServiceSearch] = useState("");
  const [sortField, setSortField] = useState("");

  // Fetch bookings from backend
  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        `/api/bookings/?user=${userSearch}&service=${serviceSearch}&sort_by=${sortField}`
      );
      setBookings(res.data);
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    }
  };

  // Fetch on mount or when filters change
  useEffect(() => {
    fetchBookings();
  }, [userSearch, serviceSearch, sortField]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">User Bookings</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by user"
          value={userSearch}
          onChange={(e) => setUserSearch(e.target.value)}
          className="p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Search by service"
          value={serviceSearch}
          onChange={(e) => setServiceSearch(e.target.value)}
          className="p-2 border rounded"
        />
        <select
          value={sortField}
          onChange={(e) => setSortField(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">Sort by</option>
          <option value="service__price">Price</option>
          <option value="created_at">Booking Date</option>
        </select>
        <button
          onClick={fetchBookings}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Apply
        </button>
      </div>

      {/* Bookings Table */}
      <table className="min-w-full bg-white rounded shadow">
        <thead className="bg-blue-500 text-white">
          <tr>
            <th className="p-2">User</th>
            <th className="p-2">Service</th>
            <th className="p-2">Price</th>
            <th className="p-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id} className="border-b text-center">
              <td className="p-2">{b.user.username}</td>
              <td className="p-2">{b.service.name}</td>
              <td className="p-2">₹ {b.service.price}</td>
              <td className="p-2">{new Date(b.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookingsPage;
