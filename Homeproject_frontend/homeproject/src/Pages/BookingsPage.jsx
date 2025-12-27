// src/Components/BookingsPage.jsx
import React, { useEffect, useState } from "react";
import { getBookingsAPI } from "../Service/allAPI";

function  BookingsPage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await getBookingsAPI();
        setBookings(res.data);
      } catch (err) {
        console.error("Failed to fetch bookings:", err);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 font-sans px-4 py-8">
      <h1 className="text-4xl font-bold mb-6 text-center">User Bookings</h1>

      {bookings.length === 0 ? (
        <p className="text-gray-500 text-center">No bookings yet.</p>
      ) : (
        <div className="overflow-x-auto max-w-6xl mx-auto">
          <table className="min-w-full bg-white shadow rounded-lg">
            <thead className="bg-blue-500 text-white">
              <tr>
                <th className="py-2 px-4">User</th>
                <th className="py-2 px-4">Service</th>
                <th className="py-2 px-4">Price</th>
                <th className="py-2 px-4">Date</th>
                <th className="py-2 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="text-center border-b">
                  <td className="py-2 px-4">{booking.user.username}</td>
                  <td className="py-2 px-4">{booking.service.name}</td>
                  <td className="py-2 px-4">₹ {booking.service.price}</td>
                  <td className="py-2 px-4">
                    {new Date(booking.date).toLocaleString()}
                  </td>
                  <td className="py-2 px-4">{booking.status || "Pending"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default BookingsPage;
