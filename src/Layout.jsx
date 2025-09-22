import React from "react";
import Navbar from "./Navbar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col py-5">
      {/* Top Navbar */}
      <Navbar />

      {/* Page Content */}
      <main className="flex-1">{children}</main>
    </div>
  );
};

export default Layout;
