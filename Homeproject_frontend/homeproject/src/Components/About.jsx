import React from "react";
import aboutImage from "../assets/images/plumber.jpeg"; // Add a relevant image
import team1 from "../assets/images/person.jpeg";
import team2 from "../assets/images/person2.jpeg";
import team3 from "../assets/images/person3.jpeg";
import { Link, useNavigate } from "react-router-dom";

function About() {
  return (
    <section className="w-full min-h-screen bg-gray-50">
      <nav className="absolute top-0 left-0 w-full z-20 flex justify-between items-center px-10 py-6 bg-transparent">
        <ul className="flex gap-6 m-0  text-light p-0 bg-none text-light list-none">
          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Service", path: "/api/categories" },
            { name: "Contact", path: "/contact" },
          ].map((item) => (
            <li className="text-white"  key={item.name}>
              <Link
                to={item.path}
                className="text-white font-bold hover:text-blue-500"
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
      {/* Hero Section */}
      <div
        className="relative w-full h-96 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${aboutImage})` }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <h1
          className="text-5xl md:text-6xl font-bold text-white z-10 text-center px-4"
          style={{ fontFamily: "Bona Nova SC, serif" }}
        >
          About Our Home Services
        </h1>
      </div>

      {/* Company Story */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2
          className="text-4xl md:text-5xl font-bold text-center mb-8"
          style={{ fontFamily: "Cormorant, serif" }}
        >
          Who We Are
        </h2>
        <p
          className="text-gray-700 text-lg md:text-xl text-center leading-relaxed"
          style={{ fontFamily: "Underdog, system-ui" }}
        >
          We are a dedicated home services platform committed to connecting homeowners with trusted professionals for all their household needs.
          From plumbing and electrical work to cleaning and pest control, our goal is to provide reliable, high-quality services that make your life easier.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Cormorant, serif" }}>
              Our Mission
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed" style={{ fontFamily: "Underdog, system-ui" }}>
              To deliver convenient, trustworthy, and top-quality home services to every household. We aim to make home maintenance stress-free by providing trained professionals at your doorstep.
            </p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "Cormorant, serif" }}>
              Our Vision
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed" style={{ fontFamily: "Underdog, system-ui" }}>
              To be the leading home services marketplace, known for professionalism, reliability, and customer satisfaction. We envision a world where every home is well-maintained effortlessly.
            </p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2
          className="text-4xl md:text-5xl font-bold text-center mb-12"
          style={{ fontFamily: "Cormorant, serif" }}
        >
          Meet Our Team
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[team1, team2, team3].map((team, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-2xl transition">
              <img src={team} alt={`Team member ${index + 1}`} className="w-40 h-40 mx-auto rounded-full mb-4 object-cover" />
              <h3 className="text-2xl font-bold" style={{ fontFamily: "Cormorant, serif" }}>John Doe</h3>
              <p className="text-gray-600 mt-2" style={{ fontFamily: "Underdog, system-ui" }}>Lead Technician</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-blue-500 py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-6" style={{ fontFamily: "Bona Nova SC, serif" }}>
          Ready to Book a Service?
        </h2>
        <p className="text-center text-white text-lg md:text-xl mb-8" style={{ fontFamily: "Underdog, system-ui" }}>
          Experience convenience, trust, and quality with our professional home services.
        </p>
        <div className="flex justify-center">
          <a
            href="/Register"
            className="bg-white text-blue-500 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition"
            style={{ fontFamily: "Bona Nova SC, serif" }}
          >
            Get Started
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
