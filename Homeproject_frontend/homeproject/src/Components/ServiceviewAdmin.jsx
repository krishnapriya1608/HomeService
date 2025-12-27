import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
function ServiceviewAdmin({ category }) {
  const [services, setServices] = useState([]);
  const [editService, setEditService] = useState(null);

  // Get token from localStorage
  const token = localStorage.getItem("access_token")?.trim();

  // Fetch services by category
  const fetchServices = async () => {
    if (!token) {
      console.error("No token found in localStorage");
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:8000/api/service/${category.id}/`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setServices(res.data);
    } catch (err) {
      console.error("Failed to fetch services:", err.response || err);
    }
  };

  useEffect(() => {
    fetchServices();
  }, [category]);

  // Delete service
const handleDelete = async (id) => {
  if (!window.confirm("Are you sure?")) return;

  try {
    await axios.delete(
      `http://localhost:8000/api/service-crud/${id}/`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
      toast.success("Service deleted!", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "colored",
          });
    fetchServices();
  } catch (err) {
    console.error(
      "Delete failed:",
      err.response?.data || err.message
    );
  }
};


  // Update service
const handleUpdate = async () => {
  if (!editService) return;

  try {
    const formData = new FormData();
    formData.append("name", editService.name);
    formData.append("price", editService.price);
    formData.append("description", editService.description);
    formData.append("duration_minutes", editService.duration_minutes);

    if (editService.image instanceof File) {
      formData.append("image", editService.image);
    }

    await axios.patch(
      `http://localhost:8000/api/service-crud/${editService.id}/`,
      formData,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

  toast.success("Service updated!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });    setEditService(null);
    fetchServices();
  } catch (err) {
    console.error(
      "UPDATE FAILED:",
      err.response?.data || err.message
    );
  }
};


  if (!token) return <p className="text-red-500">You are not authorized.</p>;

  return (
    <div className="p-6">
      <h2 style={{ fontFamily: "Cormorant, serif" }}  className="text-xl font-semibold mb-4">
        Services for Category: {category.name}
      </h2>

      <table className="w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">Image</th>
            <th style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">Name</th>
            <th style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">Description</th>
            <th style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">Price</th>
            <th style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">Duration</th>
            <th style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.length > 0 ? (
            services.map((srv) => (
              <tr key={srv.id} className="hover:bg-gray-50">
                <td className="border p-2">
                  {srv.image ? (
                    <img
                      src={
                        srv.image.startsWith("http")
                          ? srv.image
                          : `http://localhost:8000${srv.image}`
                      }
                      alt={srv.name || "Service"}
                      className="h-12 w-12 object-cover rounded"
                      onError={(e) => (e.target.src = "/assets/no-image.png")}
                    />
                  ) : (
                    <span>No image</span>
                  )}
                </td>
                <td style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">{srv.name || "N/A"}</td>
                <td style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">{srv.description || "N/A"}</td>
                <td style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">₹ {srv.price != null ? srv.price : "0.00"}</td>
                <td style={{ fontFamily: "Cormorant, serif" }}  className="border p-2">{srv.duration_minutes || 60} mins</td>
                <td style={{ fontFamily: "Cormorant, serif" }}  className="border p-2 flex gap-2">
                  <button
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                    onClick={() => setEditService(srv)}
                    style={{ fontFamily: "Cormorant, serif" }} 
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => handleDelete(srv.id)}
                    style={{ fontFamily: "Cormorant, serif" }} 
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td style={{ fontFamily: "Cormorant, serif" }}  colSpan="6" className="text-center p-4 text-gray-500">
                No services found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Edit Modal */}
      {editService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96">
            <h3 style={{ fontFamily: "Cormorant, serif" }}  className="text-lg font-semibold mb-4">Edit Service</h3>

            <input
              className="border p-2 w-full mb-2"
              value={editService.name || ""}
              onChange={(e) =>
                setEditService({ ...editService, name: e.target.value })
              }
              placeholder="Name"
            />

            <textarea
              className="border p-2 w-full mb-2"
              value={editService.description || ""}
              onChange={(e) =>
                setEditService({ ...editService, description: e.target.value })
              }
              placeholder="Description"
            />

            <input
              className="border p-2 w-full mb-2"
              type="number"
              value={editService.price || 0}
              onChange={(e) =>
                setEditService({ ...editService, price: parseFloat(e.target.value) })
              }
              placeholder="Price"
            />

            <select
              className="border p-2 w-full mb-2"
              value={editService.duration_minutes || 60}
              onChange={(e) =>
                setEditService({ ...editService, duration_minutes: parseInt(e.target.value) })
              }
            >
              <option style={{ fontFamily: "Cormorant, serif" }}  value={30}>30 mins</option>
              <option style={{ fontFamily: "Cormorant, serif" }}  value={60}>60 mins</option>
              <option style={{ fontFamily: "Cormorant, serif" }}  value={90}>90 mins</option>
              <option style={{ fontFamily: "Cormorant, serif" }}  value={120}>120 mins</option>
            </select>

            <input
              type="file"
              onChange={(e) =>
                setEditService({ ...editService, image: e.target.files[0] })
              }
              className="mb-2"
            />

            <div className="flex justify-end gap-3 mt-4">
              <button style={{ fontFamily: "Cormorant, serif" }}  onClick={() => setEditService(null)}>Cancel</button>
              <button
                onClick={handleUpdate}
                className="bg-blue-500 text-white px-4 py-2 rounded"
                style={{ fontFamily: "Cormorant, serif" }} 
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ServiceviewAdmin;
