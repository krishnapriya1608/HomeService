import React, { useEffect, useState } from "react";
import axios from "axios";

function ServiceBookings({ serviceId, title }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    if (!serviceId) return;

    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("access_token");
        const res = await axios.get(
          `http://localhost:8000/api/admin/bookings/service/${serviceId}/`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        // normalize status to lowercase
        const normalized = res.data.map(b => ({
          ...b,
          status: b.status ? b.status.toLowerCase() : "pending"
        }));

        setBookings(normalized);
      } catch (err) {
        console.error(err);
        setError("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };


    fetchBookings();
  }, [serviceId]);

  const updateBookingStatus = async (bookingId, status) => {
    try {
      const token = localStorage.getItem("access_token");
      await axios.patch(
        `http://localhost:8000/api/admin/bookings/${bookingId}/status/`,
        { status }, // <-- use the passed status
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update local state
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
      );
    } catch (err) {
      console.error("Failed to update booking status", err);
    }
  };


  if (loading) return <p style={{ fontFamily: "Cormorant, serif" }} >Loading bookings...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (bookings.length === 0) return <p style={{ fontFamily: "Cormorant, serif" }} >No bookings found for this service.</p>;

  const filteredBookings = bookings.filter(
    (b) => !filterStatus || b.status === filterStatus
  );

  return (
    <div>
      {/* Filter by Status */}
      <div className="mb-4 flex gap-2 items-center">
        
         
        
        <label style={{ fontFamily: "Cormorant, serif" }} >Status:</label>
        <select
          value={filterStatus}
          style={{ fontFamily: "Cormorant, serif" }} 
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border p-2 rounded"
        >
          <option style={{ fontFamily: "Cormorant, serif" }}  value="">All</option>
          <option style={{ fontFamily: "Cormorant, serif" }} value="pending">Pending</option>
          <option style={{ fontFamily: "Cormorant, serif" }} value="confirmed">Confirmed</option>
          <option style={{ fontFamily: "Cormorant, serif" }} value="completed">Completed</option>
          <option style={{ fontFamily: "Cormorant, serif" }} value="cancelled">Cancelled</option>
        </select>

      </div>

      <table className="w-full border border-gray-200 rounded overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            {[
              "Customer",
              "Contact",
              "Service",
              "Date",
              "Time",
              "Status",
              "Actions",
            ].map((h) => (
              <th
                key={h}
                className="px-4 py-2 text-sm font-semibold border"
                style={{ fontFamily: "Cormorant, serif" }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {filteredBookings.map((b) => (
            <tr key={b.id} className="text-center hover:bg-gray-50">
              <td style={{ fontFamily: "Cormorant, serif" }} className="border px-3 py-2">{b.user_name}</td>
              <td style={{ fontFamily: "Cormorant, serif" }} className="border px-3 py-2">{b.user_contact}</td>
              <td style={{ fontFamily: "Cormorant, serif" }} className="border px-3 py-2">{b.service_name}</td>
              <td style={{ fontFamily: "Cormorant, serif" }} className="border px-3 py-2">{b.date}</td>
              <td style={{ fontFamily: "Cormorant, serif" }} className="border px-3 py-2">{b.time}</td>
              <td style={{ fontFamily: "Cormorant, serif" }} className="border px-3 py-2 capitalize">{b.status}</td>

              <td className="border px-3 py-2">
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => updateBookingStatus(b.id, "confirmed")}
                    className="bg-green-500 text-black px-2 rounded"
                  >
                    ✓
                  </button>
                  <button
                    onClick={() => updateBookingStatus(b.id, "cancelled")}
                    className="bg-red-500 text-black px-2 rounded"
                  >
                    ✕
                  </button>
                  <button
                    onClick={() => updateBookingStatus(b.id, "completed")}
                    className="bg-blue-500 text-black px-2 rounded"
                  >
                    ✔
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredBookings.length === 0 && <p className="mt-2">No bookings for this filter.</p>}
    </div>
  );
}

export default ServiceBookings;
