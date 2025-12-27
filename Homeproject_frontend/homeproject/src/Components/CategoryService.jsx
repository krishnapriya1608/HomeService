import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Plumbing from "../assets/images/cleaningstaff.jpeg";

function CategoryService() {
  const { categoryId } = useParams();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("access_token");

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const [bookingData, setBookingData] = useState({
    user_name: "",
    user_contact: "",
    date: "",
    time: "",
  });

  const [bookingMessage, setBookingMessage] = useState("");

  useEffect(() => {
    if (!categoryId) return;

    const fetchServices = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/services/${categoryId}/`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setServices(res.data);
      } catch (err) {
        setError("Failed to load services");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [categoryId]);

  const handleChange = (e) => {
    setBookingData({ ...bookingData, [e.target.name]: e.target.value });
  };

  const openModal = (service) => {
    setSelectedService(service);
    setShowModal(true);
    setBookingMessage("");
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedService(null);
    setBookingData({ user_contact: "", date: "", time: "" });
  };

  const handleBookingSubmit = async () => {
    try {
      await axios.post(
        "http://localhost:8000/api/bookings/",
        {
          service: selectedService.id,
          ...bookingData,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setBookingMessage(" Booking successful!");
      setTimeout(closeModal, 1500);
    } catch (err) {
      setBookingMessage(" Booking failed");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;

  return (
    <div className="w-full bg-black">

      
      {/* Banner */}
      <div

        className="relative h-[220px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${Plumbing})` }}
      >
        
        
        <div className="absolute inset-0 bg-black/70"></div>
          <nav className="absolute top-0  left-0 w-full z-20 flex justify-between items-center px-10 py-6">
          <ul className="flex gap-6 m-0 p-0 list-none">
            {[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Service", path: "/categories" },
              { name: "Contact", path: "/contact" },
              {name:"Profile",path:"/users"},
            ].map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className="text-black font-bold hover:text-blue-500"
                  style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex gap-4">
            <Link
              to="/login"
              className="text-white border border-white px-4 py-1 w-[90px] rounded hover:bg-white hover:text-black transition"
              style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }}
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-blue-500 px-4 py-1 rounded text-white hover:bg-blue-600 transition"
              style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }}
            >
              Signup
            </Link>
          </div>
        </nav>
       
    
      </div>


      {/* Cards */}
      <div className="py-10">
         <h2 style={{ fontFamily: "Rubik Wet Paint, system-ui" ,fontSize:"80px",marginTop:"40px"}}className="relative text-4xl text-center font-bold text-white">
          Services in this Category
        </h2>
        <div className="max-w-6xl mt-50 mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {services.map((s) => (
            <div
              key={s.id}
              className="bg-gray-900 text-white rounded shadow-lg overflow-hidden"
            >
              <img
                src={
                  s.image
                    ? `http://localhost:8000${s.image}`
                    : "https://via.placeholder.com/300x200"
                }
                style={{ fontFamily: "Cormorant, serif" }}

                alt={s.name}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h3 style={{ fontFamily: "Cormorant, serif" }}
                  className="text-lg font-semibold">{s.name}</h3>
                <p style={{ fontFamily: "Cormorant, serif" }}
                >₹ {s.price}</p>
                <p style={{ fontFamily: "Cormorant, serif" }} className="text-sm text-gray-400">
                  Provider: {s.provider_name}
                </p>

                <button
                  onClick={() => openModal(s)}
                  className="mt-4 w-full bg-blue-600 hover:bg-blue-700 py-2 rounded"
                  style={{ fontFamily: "Cormorant, serif" }}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== MODAL ===== */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="bg-white w-full max-w-md rounded-lg p-6 relative">
            <button
              onClick={closeModal}
              className="absolute top-2 right-3 text-xl"
            >
              ✕
            </button>

            <h3 style={{ fontFamily: "Cormorant, serif" }} className="text-xl font-bold mb-2">
              Book {selectedService?.name}
            </h3>
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              value={bookingData.user_name}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-2"
            />


            <input
              type="text"
              name="user_contact"
              placeholder="Contact Number"
              style={{ fontFamily: "Cormorant, serif" }}

              value={bookingData.user_contact}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-2"
            />

            <input
              type="date"
              name="date"
              value={bookingData.date}
              style={{ fontFamily: "Cormorant, serif" }}

              onChange={handleChange}
              className="w-full border p-2 rounded mb-2"
            />

            <input
              type="time"
              name="time"
              value={bookingData.time}
              style={{ fontFamily: "Cormorant, serif" }}
              onChange={handleChange}
              className="w-full border p-2 rounded mb-3"
            />

            <button
              onClick={handleBookingSubmit}
              style={{ fontFamily: "Cormorant, serif" }}

              className="w-full bg-green-600 text-white py-2 rounded"
            >
              Confirm Booking
            </button>

            {bookingMessage && (
              <p style={{ fontFamily: "Cormorant, serif" }}
                className="text-center mt-2">{bookingMessage}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CategoryService;
