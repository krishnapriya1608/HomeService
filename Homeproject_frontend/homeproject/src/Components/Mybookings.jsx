import React, { useEffect, useState } from "react";
import axios from "axios";

function Mybookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:8000/my-bookings/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`, // if using JWT
        },
      });
      setBookings(res.data);
    } catch (err) {
      console.error(err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading your bookings...</p>;

  if (bookings.length === 0)
    return <p className="text-center mt-10 text-gray-500">You have no bookings yet.</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">My Bookings</h2>

      <div className="space-y-4">
        {bookings.map((b) => (
          <div key={b.id} className="bg-white p-4 rounded shadow flex gap-4 items-center">
            <img
              src={b.service_image ? `http://localhost:8000${b.service_image}` : "https://via.placeholder.com/100"}
              alt={b.service_name}
              className="h-20 w-20 object-cover rounded"
            />
            <div>
              <h3 className="font-semibold text-lg">{b.service_name}</h3>
              <p>Date: {b.date}</p>
              <p>Address: {b.address}</p>
              <p>Notes: {b.notes || "-"}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Mybookings;
