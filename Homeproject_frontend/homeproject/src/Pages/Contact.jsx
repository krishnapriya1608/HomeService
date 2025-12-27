import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <div className="min-h-screen bg-gray-100  px-6">
         <nav className="relative z-10 flex justify-between items-center px-10 py-6">
          <ul className="flex gap-6 m-0 p-0 list-none">
            {[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Service", path: "/categories" },
              { name: "Contact", path: "/contact" },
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
              className="text-black border border-white px-4 py-1 w-[90px] rounded hover:bg-white hover:text-black transition"
              style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none",color:"black" }}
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
      {/* Heading */}
      <div className="text-center mb-14">
        <h1
          className="text-5xl font-bold text-gray-800"
          style={{ fontFamily: "Cormorant, serif" }}
        >
          Contact Us
        </h1>
        <p style={{ fontFamily: "Cormorant, serif" }} className="text-gray-600 mt-4 max-w-xl mx-auto">
          Have questions or need help? Reach out to us — we’re always happy to help.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="bg-white p-8 rounded-xl shadow-md">
          <h2 style={{ fontFamily: "Cormorant, serif" }} className="text-2xl font-semibold mb-6 text-gray-800">
            Get in Touch
          </h2>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-blue-500 text-xl" />
              <span style={{ fontFamily: "Cormorant, serif" }} className="text-gray-700">+91 98765 43210</span>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-blue-500 text-xl" />
              <span style={{ fontFamily: "Cormorant, serif" }} className="text-gray-700">support@househarmony.com</span>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-blue-500 text-xl" />
              <span style={{ fontFamily: "Cormorant, serif" }} className="text-gray-700">
                Kochi, Kerala, India
              </span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-xl shadow-md">
          <h2 style={{ fontFamily: "Cormorant, serif" }} className="text-2xl font-semibold mb-6 text-gray-800">
            Send a Message
          </h2>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              style={{ fontFamily: "Cormorant, serif" }}
              className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              style={{ fontFamily: "Cormorant, serif" }}
              className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              style={{ fontFamily: "Cormorant, serif" }}
              className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            ></textarea>

            <button
              type="submit"
              style={{ fontFamily: "Cormorant, serif" }}
              className="w-full bg-blue-500 text-white py-3 rounded-md font-semibold hover:bg-blue-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
