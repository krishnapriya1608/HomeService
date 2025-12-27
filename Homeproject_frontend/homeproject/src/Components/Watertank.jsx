import React, { useState } from "react";
import cleaning from "../assets/images/cleaningstaff.jpeg";
import { motion } from "framer-motion";
import arrow from "../assets/images/arrows.png";
function Watertank() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        date: "",
        address: "",
        notes: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Your cleaning service booking request has been submitted!");
    };

    return (
        <div className="min-h-screen bg-black  font-sans">
            <div
                className="absolute bottom-0 inset-0 pointer-events-none"
                style={{
                    backgroundImage: `url(${arrow}), url(${arrow})`,
                    backgroundSize: "contain",
                    backgroundPosition: "-40px -70px,  calc(1150px - 1px),  calc(100% - 20px)",
                    backgroundRepeat: "no-repeat",
                    backgroundBlendMode: "multiply",
                    zIndex: -1,
                }}
            ></div>

            {/* Header */}
            <div className="flex justify-center">
                <div
                    className="relative w-full h-[500px] bg-cover   bg-no-repeat"
                    style={{ backgroundImage: `url(${cleaning})` }}
                >
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/80"></div>

                    {/* Content on top */}
                    <h1 style={{ fontFamily: "Rubik Wet Paint, system-ui" }} className="absolute text-center
                     text-8xl text-white font-bold  top-1/2 -translate-y-2/4 left-1/3">
                        WaterTank Service Booking
                    </h1>
                </div>
            </div>


            {/* Description */}
            <motion.div
                className="max-w-3xl mx-auto mt-10 p-6 rounded-xl mb-10"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ fontFamily: "Cormorant, serif" }}
                    className=" relative text-xl font-semibold mb-3  text-center !text-gray-100"
                >
                    Professional WaterTank Cleaning
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{ fontFamily: "Underdog, system-ui" }}
                    className="text-gray-100  mt-6 leading-relaxed "
                >
                    Our trained cleaning professionals provide top-quality cleaning for
                    your home. We ensure a fresh, hygienic, and spotless environment using
                    eco-friendly products. Book your cleaning session now and let us make
                    your home shine!
                </motion.p>
            </motion.div>


            {/* Booking Form */}
            <form
                onSubmit={handleSubmit}
                className="max-w-xl mx-auto  p-6 rounded-xl shadow-md"
            >
                <h2 style={{ fontFamily: "Underdog, system-ui" }} className="text-lg font-semibold mb-4 !text-gray-100">
                    Fill the form to book your cleaning service
                </h2>

                {/* Name */}
                <label style={{ fontFamily: "Underdog, system-ui" }} className="block font-medium text-gray-100 mb-1">Full Name</label>
                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-2 mb-4 rounded border border-gray-300"
                    placeholder="Enter your name"

                />

                {/* Phone */}
                <label style={{ fontFamily: "Underdog, system-ui" }} className="block font-medium text-gray-100 mb-1">Phone Number</label>
                <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full p-2 mb-4 rounded border border-gray-300"
                    placeholder="Enter your phone number"
                />

                {/* Date */}
                <label style={{ fontFamily: "Underdog, system-ui" }} className="block font-medium text-gray-100 mb-1">Preferred Date</label>
                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full p-2 mb-4 rounded border border-gray-300"
                />

                {/* Address */}
                <label style={{ fontFamily: "Underdog, system-ui" }} className="block font-medium text-gray-100 mb-1">Address</label>
                <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full p-2 mb-4 rounded border border-gray-300"
                    placeholder="Enter your address"
                />

                {/* Notes */}
                <label style={{ fontFamily: "Underdog, system-ui" }} className="block font-medium text-gray-100 mb-1">Additional Notes</label>
                <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full p-2 mb-4 rounded border border-gray-300"
                    placeholder="Any extra instructions?"
                />

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-100 transition"
                    style={{ fontFamily: "Underdog, system-ui" }}
                >
                    Book Cleaning Service
                </button>
            </form>
        </div>
    );
}

export default Watertank;
