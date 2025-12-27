import React, { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import banner from "../assets/images/leaf1.png"; // use your style

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
    is_service_admin: false, // checkbox for service admin
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/accounts/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        alert(
          form.is_service_admin
            ? "Registered as Service Admin. Waiting for approval."
            : "Registered successfully!"
        );
        navigate("/login");
      } else {
        const data = await res.json();
        alert(JSON.stringify(data));
      }
    } catch (err) {
      console.error(err);
      alert("Registration failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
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
      className=" relative min-h-screen flex justify-center items-center bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <form
        onSubmit={handleSubmit}
        className="relative bg-white p-8 w-full max-w-sm shadow-lg rounded-xl z-10"
      >
        <h2   style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }} className="text-2xl font-bold text-center mb-6 text-gray-700">
          Register
        </h2>

        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
            style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }}
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          name="email"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
            style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }}
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
            style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }}
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          name="password"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={handleChange}
            style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }}
          required
          className="w-full mb-3 p-2 border rounded"
        />

        <div className="mb-4">
          <label style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }} className="flex items-center gap-2">
            <input
              type="checkbox"
              name="is_service_admin"
              style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }} 
              checked={form.is_service_admin}
              onChange={handleChange}
            />
            Register as Service Admin
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 py-2 rounded text-white hover:bg-blue-700"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        <p   style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }} className="text-center mt-4">
          Already have an account?{" "}
          <span   style={{ fontFamily: "Bona Nova SC, serif", textDecoration: "none" }}
            className="text-blue-600 cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
     </div>
  );
}

export default Register;
