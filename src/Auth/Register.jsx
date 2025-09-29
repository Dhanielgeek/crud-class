import React, { useState } from "react";
import { X } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = ({ onclose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    age: "",
    phoneNumber: "",
    profilePicture: null, // file
  });

  const [preview, setPreview] = useState(null); // For image preview
  const [loading, setloading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nav = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, profilePicture: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setloading(true);

      // Use FormData for file upload
      const data = new FormData();
      data.append("fullName", formData.fullName);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("age", formData.age);
      data.append("phoneNumber", formData.phoneNumber);
      if (formData.profilePicture) {
        data.append("profilePicture", formData.profilePicture);
      }

      const res = await axios.post(
        "https://product-api-mrbb.onrender.com/register",
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setFormData("");
      nav("/login");
      console.log(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative sm:p-8 overflow-y-auto max-h-[90vh]">
        {/* Close button */}
        <button
          onClick={onclose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={20} />
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold mb-6 text-center text-[#4D148C]">
          Create Account
        </h2>

        {/* Form */}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#4D148C] text-sm sm:text-base"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#4D148C] text-sm sm:text-base"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#4D148C] text-sm sm:text-base"
            required
          />
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#4D148C] text-sm sm:text-base"
            required
          />
          <input
            type="tel"
            name="phoneNumber"
            placeholder="Phone Number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#4D148C] text-sm sm:text-base"
            required
          />

          {/* File Upload */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Profile Picture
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
                alt="Profile Preview"
                className="w-24 h-24 rounded-full object-cover mt-2 border"
              />
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#4D148C] text-white py-2 rounded-lg font-semibold hover:bg-[#3b0f6b] transition text-sm sm:text-base"
          >
            {loading ? <span>Registering....</span> : <span>Sign Up</span>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
