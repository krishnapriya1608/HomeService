import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [filters, setFilters] = useState({ status: "", service: "", category: "", customer: "", date: "" });

  const token = localStorage.getItem("access_token");

  const fetchBookings = async () => {
    const params = { ...filters }; // filters applied
    const res = await axios.get("http://localhost:8000/api/admin/bookings/", {
      headers: { Authorization: `Bearer ${token}` },
      params,
    });
    setBookings(res.data);
  };

  useEffect(() => { fetchBookings(); }, [filters]);

  const handleStatusChange = async (id, status) => {
    await axios.patch(
      `http://localhost:8000/api/admin/bookings/${id}/status/`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchBookings();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Bookings</h2>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        <select onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <input type="date" onChange={(e) => setFilters({ ...filters, date: e.target.value })} />
      </div>

      {/* Booking List */}
      <table className="w-full border-collapse border border-gray-400">
        <thead>
          <tr>
            <th className="border p-2">Customer</th>
            <th className="border p-2">Service</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Date/Time</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td className="border p-2">{b.user_name} ({b.user_email})</td>
              <td className="border p-2">{b.service_name}</td>
              <td className="border p-2">{b.category_name}</td>
              <td className="border p-2">{b.date} {b.time}</td>
              <td className="border p-2">{b.status}</td>
              <td className="border p-2 space-x-2">
                <button onClick={() => handleStatusChange(b.id, "confirmed")} className="bg-green-500 px-2 rounded">Confirm</button>
                <button onClick={() => handleStatusChange(b.id, "cancelled")} className="bg-red-500 px-2 rounded">Cancel</button>
                <button onClick={() => handleStatusChange(b.id, "completed")} className="bg-blue-500 px-2 rounded">Complete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminBookings;
