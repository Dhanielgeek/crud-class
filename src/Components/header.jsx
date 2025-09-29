import { Bus } from "lucide-react";
import { useState } from "react";
import Login from "../Auth/Login";
import Register from "../Auth/Register";

const Header = () => {
  const [openLoginModal, setopenLoginModal] = useState(false);
  const [openRegister, setopenRegister] = useState(false);

  return (
    <div className="w-full h-[12vh] flex justify-center items-center px-4">
      <div className="w-full sm:w-[90%] md:w-[70%] h-[76%] border border-[#E6E8F0] rounded-lg flex justify-between items-center px-3 sm:px-6">
        {/* Logo */}
        <div className="flex items-center gap-2 text-[#4D148C] font-bold text-sm sm:text-base md:text-lg">
          <Bus className="w-5 h-5 sm:w-6 sm:h-6" />
          <p className="font-serif">
            <span className="text-black">Van</span> Connect
          </p>
        </div>

        {/* Links */}
        <div className="hidden sm:flex gap-4 text-sm sm:text-base font-medium">
          <p className="cursor-pointer">Driver</p>
          <p className="cursor-pointer">Customer</p>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => setopenLoginModal(true)}
            className="px-4 sm:px-6 py-1 sm:py-2 text-[#4D148C] font-medium rounded-lg border-[#4D148C] border text-sm sm:text-base"
          >
            Login
          </button>
          <button
            onClick={() => setopenRegister(true)}
            className="px-4 sm:px-6 py-1 sm:py-2 rounded-lg font-medium bg-[#4D148C] text-white text-sm sm:text-base"
          >
            SignUp
          </button>
        </div>
      </div>

      {openLoginModal && <Login onclose={() => setopenLoginModal(false)} />}
      {openRegister && <Register onclose={() => setopenRegister(false)} />}
    </div>
  );
};

export default Header;
