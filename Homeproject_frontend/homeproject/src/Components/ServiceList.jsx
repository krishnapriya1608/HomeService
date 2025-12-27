import React, { useEffect, useState } from "react";
import axios from "axios";

function ServiceList({ category }) {
  const [services, setServices] = useState([]);
  const [editService, setEditService] = useState(null);
  const token = localStorage.getItem("admin_access_token");

  const fetchServices = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/services/?category=${category.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setServices(res.data);
    } catch (err) {
      console.error(err);
      setServices([]);
    }
  };

  useEffect(() => {
    fetchServices();
  }, [category]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this service?")) return;
    try {
      await axios.delete(`http://localhost:8000/services/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    if (!editService) return;

    const formData = new FormData();
    formData.append("name", editService.name);
    formData.append("description", editService.description);
    formData.append("price", editService.price);
    formData.append("duration_minutes", editService.duration_minutes);
    if (editService.image instanceof File) formData.append("image", editService.image);

    try {
      await axios.put(`http://localhost:8000/services/${editService.id}/`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setEditService(null);
      fetchServices();
      toast.success("Update successful!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });
    } catch (err) {
      console.error(err);
    }
  };

  if (!token) return <p className="text-red-500">Unauthorized</p>;

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Services in {category.name}</h2>
      <table className="w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Image</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Duration</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.length > 0 ? (
            services.map((srv) => (
              <tr key={srv.id} className="hover:bg-gray-50">
                <td className="border p-2">
                  {srv.image ? (
                    <img
                      src={srv.image.startsWith("http") ? srv.image : `http://localhost:8000${srv.image}`}
                      alt={srv.name}
                      className="h-12 w-12 object-cover rounded"
                    />
                  ) : (
                    "No image"
                  )}
                </td>
                <td className="border p-2">{srv.name}</td>
                <td className="border p-2">{srv.description}</td>
                <td className="border p-2">₹ {srv.price}</td>
                <td className="border p-2">{srv.duration_minutes} mins</td>
                <td className="border p-2 flex gap-2">
                  <button
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                    onClick={() => setEditService(srv)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => handleDelete(srv.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="p-4 text-center text-gray-500">
                No services
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Edit Modal */}
      {editService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96">
            <h3 className="text-lg font-semibold mb-4">Edit Service</h3>
            <input
              className="border p-2 w-full mb-2"
              value={editService.name}
              onChange={(e) => setEditService({ ...editService, name: e.target.value })}
              placeholder="Name"
            />
            <textarea
              className="border p-2 w-full mb-2"
              value={editService.description}
              onChange={(e) => setEditService({ ...editService, description: e.target.value })}
            />
            <input
              className="border p-2 w-full mb-2"
              type="number"
              value={editService.price}
              onChange={(e) => setEditService({ ...editService, price: parseFloat(e.target.value) })}
              placeholder="Price"
            />
            <select
              className="border p-2 w-full mb-2"
              value={editService.duration_minutes}
              onChange={(e) => setEditService({ ...editService, duration_minutes: parseInt(e.target.value) })}
            >
              <option value={30}>30 mins</option>
              <option value={45}>45 mins</option>
              <option value={60}>60 mins</option>
              <option value={90}>90 mins</option>
              <option value={120}>120 mins</option>
            </select>
            <input
              type="file"
              onChange={(e) => setEditService({ ...editService, image: e.target.files[0] })}
              className="mb-2"
            />
            <div className="flex justify-end gap-3 mt-4">
              <button onClick={() => setEditService(null)}>Cancel</button>
              <button onClick={handleUpdate} className="bg-blue-500 text-white px-4 py-2 rounded">
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ServiceList;
