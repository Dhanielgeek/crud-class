import React, { useState } from "react";
import { X } from "lucide-react";
import axios from "axios";

const Login = ({ onclose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = { email, password };

    try {
      setLoading(true);
      const response = await axios.post(
        "https://product-api-mrbb.onrender.com/login",
        data
      );
      console.log(response.data);
      localStorage.setItem("userId", response.data.data._id);
      localStorage.setItem("token", response.data.token);
      setEmail("");
      setPassword("");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative sm:p-8">
        {/* Close button */}
        <button
          onClick={onclose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={20} />
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold mb-6 text-center text-[#4D148C]">
          Welcome Back
        </h2>

        {/* Form */}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#4D148C] text-sm sm:text-base"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#4D148C] text-sm sm:text-base"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#4D148C] text-white py-2 rounded-lg font-semibold hover:bg-[#3b0f6b] transition text-sm sm:text-base disabled:opacity-50"
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
