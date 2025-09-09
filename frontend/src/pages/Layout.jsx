import React from "react";
import Navbar from "../components/Navbar";
import FooterSection from "../components/FooterSection";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <FooterSection />
    </div>
  );
};

export default Layout;
