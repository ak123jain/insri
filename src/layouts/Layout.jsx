 import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  const [navHeight, setNavHeight] = useState(0);

  useEffect(() => {
    const navbar = document.getElementById("app-navbar");
    if (navbar) {
      setNavHeight(navbar.offsetHeight);
    }
  }, []);

  return (
    <div className="min-h-screen bg-blue-100">
      {/* Fixed Navbar */}
      <div id="app-navbar" className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      {/* Page Content */}
      <div style={{ paddingTop: navHeight + 40 }} className="flex justify-center">
        {/* Ye wrapper hi spacing dega */}
        <div className="w-full px-4 md:px-6 lg:px-12 max-w-6xl">
          <div className="rounded-2xl p-6 shadow ">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
