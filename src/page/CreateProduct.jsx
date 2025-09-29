import axios from "axios";
import { X } from "lucide-react";
import React, { useState } from "react";

const CreateProduct = ({ onclose }) => {
  const [formData, setFormData] = useState({
    productName: "",
    price: "",
    description: "",
    productImage: null, // file
  });

  const [preview, setPreview] = useState(null);
  const [loading, setloading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, productImage: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  //   const userId = localStorage.getItem("userId");

  const HandleCreateProducts = async (e) => {
    e.preventDefault(); // ✅ stops page refresh

    try {
      setloading(true);
      const data = new FormData();
      data.append("productName", formData.productName);
      data.append("price", formData.price);
      data.append("description", formData.description);
      if (formData.productImage) {
        data.append("productImage", formData.productImage); // ✅ fixed key name
      }

      const res = await axios.post(
        `https://product-api-mrbb.onrender.com/products/create`,
        data,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      console.log(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4">
      <div className="bg-white rounded-xl shadow-lg mt-3 w-full max-w-md p-6 relative sm:p-8">
        <button
          onClick={onclose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={20} />
        </button>
        <h3 className="font-semibold">Create Product Card</h3>

        {/* ✅ pass event directly to handler */}
        <form className="w-[80%] h-[90%]" onSubmit={HandleCreateProducts}>
          <div className="w-full h-[20%] flex flex-col">
            <label>Product Name:</label>
            <input
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              type="text"
              className="px-5 py-2 border outline-none"
            />
          </div>

          <div className="w-full h-[20%] flex flex-col">
            <label>Price :</label>
            <input
              name="price"
              value={formData.price}
              onChange={handleChange}
              type="text"
              className="px-5 py-2 border outline-none"
            />
          </div>

          <div className="w-full h-[20%] flex flex-col">
            <label>Descr :</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="px-5 py-2 border outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Product Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#4D148C] text-sm sm:text-base"
            />
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-24 h-24 rounded-full object-cover mt-2 border"
              />
            )}
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="px-7 py-2 bg-[#4D148C] mt-3 text-white rounded"
            >
              {loading ? "Creating..." : "Create Products"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
