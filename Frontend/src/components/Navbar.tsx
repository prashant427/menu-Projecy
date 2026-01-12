import React from "react";
import logo from "../assets/logo.jpg";

const Navbar = () => {
  return (
    <header className="w-full  bg-[#F7F4E4] px-4 sm:px-8 py-3 flex items-end gap-10">
      
      {/* Logo */}
      <div className="flex items-center">
        <img
          src={logo}
          alt="Logo"
          className="aspect-auto logo object-contain"
        />
      </div>

      {/* Title */}
      <h1 className=" text_nav font-bold font-serif text-[#765520] w-[90%] ">
        Menu
      </h1>
    </header>
  );
};

export default Navbar;
