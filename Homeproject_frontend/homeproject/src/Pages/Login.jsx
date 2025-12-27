import React, { useState } from "react";
import banner from "../assets/images/leaf1.png";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";


function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:8000/api/accounts/login/",
      form
    );

    const data = res.data;

    // SAVE ACCESS TOKEN FOR ALL USERS
    localStorage.setItem("access_token", data.access.trim());
    localStorage.setItem("refresh_token", data.refresh);
    localStorage.setItem("is_admin", data.is_admin);     
    localStorage.setItem("admin_name", data.username); 
    console.log(data.username); 
    // OPTIONAL: admin flag
    localStorage.setItem("is_admin", data.is_admin);

toast.success("Login successful!", {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  theme: "colored",
});

    // REDIRECT BASED ON ROLE
    if (data.is_admin) {
      navigate("/admin/home");
    } else {
      navigate("/users");
    }

  } catch (err) {
toast.error("Login failed");
  }
};



  return (
    <div> <nav className="relative z-10 flex justify-between items-center px-10 py-6">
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
    <div
      style={{ backgroundImage: `url(${banner})` }}
      className="flex justify-center items-center min-h-screen bg-cover bg-center"
    >

      <form onSubmit={handleSubmit} className="bg-white p-8 mb40 w-full max-w-md shadow-lg rounded-xl relative">
        <h2 style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }} className="text-2xl font-bold text-center mb-6">Login</h2>

        <label style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }} className="block mb-2 font-medium">Username</label>
        <input type="text" name="username" value={form.username} onChange={handleChange} className="w-full p-2 mb-4 border rounded-lg" required />

        <label style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }} className="block mb-2 font-medium">Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full p-2 mb-4 border rounded-lg" required />

        <button style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }} type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">Login</button>
      </form>
    </div>
    </div>
  );
}

export default Login;
