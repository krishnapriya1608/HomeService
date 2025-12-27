import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/Home.jpeg";
import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.jpeg";
import banner3 from "../assets/images/banner3.jpeg";
import Banner from "../Pages/Banner";
import Category from "../Pages/Category";
import ChooseUs from "../Pages/ChooseUs";
function Hero() {
    return (
        <div>
            <section
                className="relative min-h-screen w-full overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url(${logo})` }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/80 z-0" />

                {/* NAVBAR */}
                <nav className="absolute top-0 left-0 w-full z-20 flex justify-between items-center px-10 py-6">
                    <ul className="flex gap-6">
                        {[
                            { name: "Home", path: "/" },
                            { name: "About", path: "/about" },
                            { name: "Service", path: "/categories" },
                            { name: "Contact", path: "/contact" },
                        ].map((item) => (
                            <li key={item.name}>
                                <Link
                                    to={item.path}
                                    className="text-white  text-decoration-none hover:text-blue-400"
                                    style={{ fontFamily: "Bona Nova SC, serif" }}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="flex gap-4">
                        <Link
                        style={{ fontFamily: "Bona Nova SC, serif" }}
                            to="/login"
                            className="border border-white text-decoration-none px-4 py-1 text-white rounded hover:bg-white hover:text-black transition"
                        >
                            Login
                        </Link>
                        <Link
                        style={{ fontFamily: "Bona Nova SC, serif" }}
                            to="/register"
                            className="bg-blue-500 px-4 py-1 text-decoration-none rounded text-white hover:bg-blue-600 transition"
                        >
                            Signup
                        </Link>
                    </div>
                </nav>

                {/* HERO TEXT */}
                <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4">
                    <h1
                        className="text-5xl md:text-6xl font-bold text-white mb-4"
                        style={{ fontFamily: "Dancing Script, cursive" }}
                    >
                        Expert Care For Your Devices
                    </h1>
                    <p
                        className="text-white text-xl"
                        style={{ fontFamily: "Ysabeau SC, sans-serif" }}
                    >
                        Where Quality Meets Convenience.
                    </p>
                </div>

                {/* FLOATING BANNER IMAGES */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-6">
                    <img className="rounded-xl w-[120px] md:w-[150px]" src={banner1} alt="" />
                    <img className="rounded-xl w-[160px] md:w-[200px]" src={banner2} alt="" />
                    <img className="rounded-xl w-[120px] md:w-[150px]" src={banner3} alt="" />
                </div>
            </section>
            <div className="min-h-screen  overflow-y-hidden pt-20">
                <Banner />
                <Category />
                <ChooseUs />
            </div>
        </div>
    );
}

export default Hero;
