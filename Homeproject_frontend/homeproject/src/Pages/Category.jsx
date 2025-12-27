import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate, useLocation, Link } from "react-router-dom";
import heroImg from "../assets/images/Banner Image.png"; // your banner image

function Category() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/categories/");
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCategoryClick = (categoryId) => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      navigate("/login");
    } else {
      navigate(`/services/${categoryId}`);
    }
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const showHero = location.pathname !== "/";
  return (
    <>
      {/* HERO SECTION */}
      {showHero && (
        <div
          className="relative overflow-y-hidden h-[520px] bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImg})` }}
        >
          <div className="absolute inset-0 bg-black/80"></div>

          {/* NAV */}
          <nav className="absolute top-0  left-0 w-full z-20 flex justify-between items-center px-10 py-6">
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
                    className="text-white text-decoration-none font-bold hover:text-blue-400"
                    style={{ fontFamily: "Bona Nova SC, serif" }}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex gap-4">
              <Link style={{ fontFamily: "Bona Nova SC, serif" }} to="/login" className="border px-4 py-1 text-decoration-none text-white rounded">
                Login
              </Link>
              <Link
                to="/register"
                style={{ fontFamily: "Bona Nova SC, serif" }}
                className="bg-blue-500 px-4 py-1 rounded text-decoration-none text-white"
              >
                Signup
              </Link>
            </div>
          </nav>

          {/* HERO TITLE */}
          <div className="relative  z-10 h-full flex items-center justify-center">
            <h1
              className="text-White text-5xl font-bold"
              style={{ fontFamily: "Cormorant, serif",color:"white" }}
            >
            </h1>
          </div>
        </div>
      )}

      {/* CATEGORY SLIDER */}
      <div className={`${showHero ? "bg-black" : "bg-none"} w-full overflow-x-hidden  overflow-y-hidden  relative `}>
        <h2
          className="text-8xl mt-20  font-bold text-center mb-30 "
          style={{
            fontFamily: "Rubik Wet Paint, system-ui",
            fontSize: showHero ? "80px" : "40px",
            color: showHero ? "white" : "black",
          }}
        >
          Our Services
        </h2>

        <Slider {...settings}>
          
          {categories.map((cat) => (
            

            <div key={cat.id} className="px-3">
              
              <div
              
                onClick={() => handleCategoryClick(cat.id)}
                className="relative h-[220px] mt-40 rounded-md overflow-hidden cursor-pointer shadow-lg hover:scale-95 transition"
                style={{
                  backgroundImage: `url(${cat.image?.startsWith("http")
                    ? cat.image
                    : `http://localhost:8000${cat.image}`
                    })`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div style={{ fontFamily: "Cormorant, serif" }}
                
                  className="absolute bottom-0 w-full bg-blue-500/60 text-white font-bold px-4 py-2 flex justify-between">
                  {cat.name} <FaArrowRight />
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </>
  );
}



export default Category;
