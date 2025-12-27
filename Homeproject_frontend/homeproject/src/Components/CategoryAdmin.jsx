import React, { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import ServiceviewAdmin from "../Components/ServiceviewAdmin";
import ServiceAdmin from "./ServiceAdmin";

function CategoryAdmin() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Fetch categories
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

  return (
    <div className="bg-gray-100 min-h-screen p-5">

      {/* Category Table */}
      <div className="bg-white p-6 rounded shadow">
        <h2 style={{ fontFamily: "Cormorant, serif" }}  className="text-xl font-semibold mb-4 text-center">
          Manage Categories
        </h2>

        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">Image</th>
              <th style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">Category</th>
              <th style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">Add Service</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="hover:bg-gray-50">
                <td className="border p-2">
                  <img
                    src={`http://localhost:8000${cat.image}`}
                    alt={cat.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>

                {/* CLICK CATEGORY NAME */}
                <td
                  className="border p-2 text-blue-600 cursor-pointer hover:underline"
                  style={{ fontFamily: "Cormorant, serif" }} 
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat.name}
                </td>

                <td className="border p-2">
                  <ServiceAdmin
                    category={cat}
                    fetchServices={() =>
                      selectedCategory?.id === cat.id &&
                      setSelectedCategory({ ...cat })
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SERVICES OF SELECTED CATEGORY */}
      {selectedCategory && (
        <div className="mt-8 bg-white p-6 rounded shadow">
          <ServiceviewAdmin category={selectedCategory} />
        </div>
      )}
    </div>
  );
}

export default CategoryAdmin;
