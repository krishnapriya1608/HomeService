import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaChartBar,
  FaTags,
  FaClipboardList,
  FaUser,
} from "react-icons/fa";

import CategoryAdmin from "../Components/CategoryAdmin";
import ServiceBookings from "../Components/ServiceBookings ";
import AdminDiscussion from "../Components/AdminDiscusion";
import { Link,useNavigate } from 'react-router-dom';

function Admin() {
    const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [user, setUser] = useState(null);

  const [services, setServices] = useState([]);
  const [customers, setCustomers] = useState(0);
  const [adminName, setAdminName] = useState("Admin"); 
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedServiceId, setSelectedServiceId] = useState("");

  /* ---------------- FETCH CUSTOMER COUNT ---------------- */
  const fetchCustomerCount = async () => {
    try {
      const res = await fetch("http://localhost:8000/admin/stats/");
      const data = await res.json();
      setCustomers(data.customers || 0);
    } catch (err) {
      console.error("Failed to fetch customers:", err);
    }
  };

   useEffect(() => {
      const access_token = localStorage.getItem("access_token");
      if (!access_token) return;
  
      fetch("http://localhost:8000/api/accounts/profile/", {
        headers: { Authorization: `Bearer ${access_token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          setUser(data);
          setTempProfile({ name: data.username || null });
        })
        .catch(console.error);
    }, []);

 


  useEffect(() => {
    fetchCustomerCount();
    const interval = setInterval(fetchCustomerCount, 5000);
    return () => clearInterval(interval);
  }, []);


    const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };


  /* ---------------- FETCH CATEGORIES ---------------- */
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/categories/")
      .then((res) => setCategories(res.data))
      .catch(console.error);
  }, []);

  /* ---------------- FETCH SERVICES BY CATEGORY (ADMIN) ---------------- */
  useEffect(() => {
    if (!selectedCategory) return;

    axios.get(`http://localhost:8000/api/service/${selectedCategory}/`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("access_token")}`,
      },
    })
      .then((res) => {
        console.log("Services response:", res.data);
        setServices(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch services:", err.response || err);
        setServices([]); // ensure array
      });
  }, [selectedCategory]);


  return (
    <div className="min-h-screen flex bg-[#f5f6fa] font-sans">
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#2f3e4d] gap-5 text-white px-6 py-8">
<h1 style={{   fontFamily: "Dancing Script, cursive",color:"pink", fontSize: "32px" }} className="text-sm font-bold mb-8">House Harmony</h1>

        <nav className="space-y-5 text-sm">
          <Link
            to="/admin/home"
            className="text-decoration-none gap-3 text-white hover:text-gray-200"
          >
            <div
              className="flex items-center gap-3"
              style={{ fontFamily: "Cormorant, serif" ,marginTop:'50px' ,fontSize:"30px"}}
            >
              <FaChartBar />
              Dashboard
            </div>
          </Link>



          <button
            onClick={() =>
              document
                .getElementById("bookings-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }

            className="flex items-center gap-3 space-y-10 text-2xl text-blue hover:text-gray-200 bg-transparent border-none cursor-pointer"
           style={{ fontFamily: "Cormorant, serif" ,marginTop:'50px' ,fontSize:"30px"}}
          >
            <FaTags />
            Categories
          </button>


          <button
            onClick={() =>
              document
                .getElementById("category-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }

            className="flex items-center gap-3 space-y-10 text-xl text-blue hover:text-gray-200 bg-transparent border-none cursor-pointer"
            style={{ fontFamily: "Cormorant, serif" ,marginTop:'50px' ,fontSize:"30px"}}
          >
            <FaClipboardList />
            Bookings
          </button>

          <button
            onClick={() =>
              document
                .getElementById("chat")
                ?.scrollIntoView({ behavior: "smooth" })
            }

            className="flex items-center gap-3 text-blue space-y-10 text-xl hover:text-gray-200 bg-transparent border-none cursor-pointer"
            style={{ fontFamily: "Cormorant, serif" ,marginTop:'50px' ,fontSize:"30px"}}
          >
            <FaUser />
            Chats
          </button>


           <button
            onClick={() =>
              handleLogout()

            }

            className="flex items-center gap-3 text-blue space-y-10 text-xl hover:text-gray-200 bg-transparent border-none cursor-pointer"
            style={{ fontFamily: "Cormorant, serif" ,marginTop:'50px' ,fontSize:"30px"}}
          >
            <FaChartBar />
            Logout
          </button>
         
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8">
        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="Revenue" value="$23,569" color="bg-green-500" />
          <StatCard title="Sales" value="3,435" color="bg-purple-500" />
          <StatCard title="Customers" value={customers} color="bg-blue-500" />
          <StatCard title="Bounce Rate" value="47%" color="bg-orange-400" />
        </div>

        {/* CONTENT */}
        <div className="space-y-6">
          <div id="bookings-section">
            <DashboardCard >
              <CategoryAdmin categories={categories} />
            </DashboardCard>
          </div>

          <div id="category-section">
            <DashboardCard title="Service Bookings"
              titleClassName="text-2xl font-bold text-gray-800 font-serif"
            >
              {/* CATEGORY SELECT */}
              <select
                style={{ fontFamily: "Cormorant, serif" }}
                className="w-full border p-2 rounded mb-3"
                value={selectedCategory}

                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setSelectedServiceId("");
                }}
              >
                <option  value="">
                  
                   <h1 style={{ fontFamily: "Cormorant, serif" }}>Select Category</h1> Select Category </option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              {/* SERVICE SELECT */}
              <select
                className="w-full border p-2 rounded"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
              // disabled={!services.length}
              >
                <option style={{ fontFamily: "Cormorant, serif" }} value="">-- Select Service --</option>
                {services.map((s) => (
                  <option style={{ fontFamily: "Cormorant, serif" }} key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              {/* BOOKINGS TABLE */}
              {selectedServiceId && (
                <div className="space-y-10 text-xl">
                  <ServiceBookings title="Service Bookings"
                    serviceId={selectedServiceId} />
                </div>
              )}
            </DashboardCard>
          </div>
          <div id="chat">
            <DashboardCard>
              <AdminDiscussion />
            </DashboardCard>
          </div>


        </div>
      </main>
    </div>
  );
}

/* ---------------- SMALL COMPONENTS ---------------- */

const StatCard = ({ title, value, color }) => (
  <div className={`${color} text-white rounded-md p-5 shadow`}>
    <p className="text-sm opacity-80">{title}</p>
    <h2 className="text-2xl font-bold space-y-10 text-xl">{value}</h2>
  </div>
);

const DashboardCard = ({ title, children }) => (
  <div className="bg-white rounded-md shadow p-6">
    <h2 className="text-lg font-semibold mb-4">{title}</h2>
    {children}
  </div>
);

export default Admin;
