 import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-blue-100 shadow px-6 py-4 flex items-center justify-between">
      {/* Left Side */}
      <div className="flex items-center space-x-6">
        <span className="font-bold text-lg text-white">Dashboard</span>
        <ul className="hidden md:flex space-x-4 text-gray-200">
          <li className="font-semibold cursor-pointer">Dashboard</li>
          <li className="cursor-pointer">Companies</li>
          <li className="cursor-pointer">Packages</li>
          <li className="cursor-pointer">Revenue</li>
          <li className="cursor-pointer">Analytics</li>
        </ul>
      </div>

      {/* Right Side */}
      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Search..."
          className="px-3 py-1 border rounded-md text-sm focus:outline-none"
        />
        <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
      </div>
    </nav>
  );
};

export default Navbar;
