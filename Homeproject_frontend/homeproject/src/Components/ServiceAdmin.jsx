import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function ServiceAdmin({ category, fetchServices }) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState({
    name: "",
    description: "",
    price: "",
    image: null,
  });

  const token = localStorage.getItem("access_token");

  console.log("TOKEN:", token);
  console.log("LAST CHAR:", token?.[token.length - 1]);



  const handleAddService = async () => {
    if (!token) return alert("Unauthorized.");

    const formData = new FormData();
    formData.append("category", category.id);
    formData.append("name", service.name);
    formData.append("description", service.description);
    formData.append("price", service.price);
    if (service.image) formData.append("image", service.image);

    try {
      await axios.post("http://localhost:8000/api/service-crud/", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Service added!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });

      setOpen(false);
      setService({ name: "", description: "", price: "", image: null });

    } catch (err) {
      console.error(err.response || err.message);
      toast.error("Failed to add service", {
        position: "top-center",
        autoClose: 2500,
        theme: "dark",
      });
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="bg-blue-500 text-white px-3 py-1 rounded"
        style={{ fontFamily: "Cormorant, serif" }}
      >
        Add Service
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96">
            <h3 style={{ fontFamily: "Cormorant, serif" }} className="text-lg font-semibold mb-4">Add Service to {category.name}</h3>
            <input
              className="border p-2 w-full mb-2"
              placeholder="Service Name"
              style={{ fontFamily: "Cormorant, serif" }}
              value={service.name}
              onChange={(e) => setService({ ...service, name: e.target.value })}
            />
            <textarea
              className="border p-2 w-full mb-2"
              style={{ fontFamily: "Cormorant, serif" }}
              placeholder="Description"
              value={service.description}
              onChange={(e) => setService({ ...service, description: e.target.value })}
            />
            <input
              className="border p-2 w-full mb-2"
              placeholder="Price"
              type="number"
              style={{ fontFamily: "Cormorant, serif" }}
              value={service.price}
              onChange={(e) => setService({ ...service, price: e.target.value })}
            />

            <input
              type="file"
              onChange={(e) => setService({ ...service, image: e.target.files[0] })}
            />
            <div className="flex justify-end gap-3 mt-4">
              <button onClick={() => setOpen(false)}>Cancel</button>
              <button style={{ fontFamily: "Cormorant, serif" }} onClick={handleAddService} className="bg-blue-500 text-white px-4 py-2 rounded">
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ServiceAdmin;
