import React from "react";
import logo from "../assets/logo.jpg";

const Navbar = () => {
  return (
    <header className="w-full bg-[#F7F4E4] px-4 sm:px-8 py-3 flex items-center gap-10">
      
      {/* Logo */}
      <div className="flex items-center">
        <img
          src={logo}
          alt="Logo"
          className="h-15  md:h-20 w-auto object-contain"
        />
      </div>

      {/* Title */}
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-[#333333]">
        Menu
      </h1>
    </header>
  );
};

export default Navbar;
