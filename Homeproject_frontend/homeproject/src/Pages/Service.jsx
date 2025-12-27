import React from "react";
import plumber from "../assets/images/plumbing.jpeg";
import electric from "../assets/images/electric.png";
import clean from "../assets/images/clean.png";
import repair from "../assets/images/repair.jpeg";
import pest from "../assets/images/pest.jpeg";
import homes1 from "../assets/images/homes.jpeg";
import deepclean from "../assets/images/deep clean.jpeg";
import watertank from "../assets/images/watertank.jpeg";

import Slider from "react-slick";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Service() {
  const navigate = useNavigate();

  // 🔐 Check login before navigation
  const handleServiceClick = (link) => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      navigate("/login");
    } else {
      navigate(link);
    }
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 3,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const services = [
    { name: "Plumbing", image: plumber, link: "/plumb" },
    { name: "Electrical Work", image: electric, link: "/electric" },
    { name: "Cleaning", image: clean, link: "/cleaning-service" },
    { name: "Repair Services", image: repair, link: "/repair" },
    { name: "Pest Control", image: pest, link: "/pest" },
    { name: "Deep Cleaning", image: deepclean, link: "/deep" },
    { name: "Water Tank Cleaning", image: watertank, link: "/water" },
  ];

  return (
    <div className="relative h-[190px] w-[1300px] mt-96 py-10">
      {/* Background Image */}
      <div
        className="absolute bottom-0 inset-0 pointer-events-none"
        style={{
          backgroundImage: `url(${homes1})`,
          backgroundSize: "contain",
          backgroundPosition: "-190px -70px",
          backgroundRepeat: "no-repeat",
          zIndex: -1,
        }}
      />

      <p
        style={{ fontFamily: "Cormorant, serif" }}
        className="text-center text-6xl font-bold mb-24 text-black"
      >
        Our Services
      </p>

      {/* Slider */}
      <Slider {...settings}>
        {services.map((service, index) => (
          <div key={index} className="px-3">
            <div
              onClick={() => handleServiceClick(service.link)}
              className="relative w-[290px] h-[230px] rounded-sm overflow-hidden cursor-pointer shadow-lg transform transition ml-64 duration-300 hover:scale-95"
              style={{
                backgroundImage: `url(${service.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                fontFamily: "Arima, system-ui",
              }}
            >
              <div className="absolute inset-0 bg-black/70"></div>

              <p
                className="absolute w-full h-[35px] bg-[#87CEEB4D]
                bottom-0 left-0 font-bold text-white px-4
                flex items-center justify-end gap-2"
              >
                {service.name}
                <FaArrowRight />
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default Service;
