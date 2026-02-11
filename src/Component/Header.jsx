import React from "react";
import Navbar from "./Navbar";

const Header = ({ role, logout }) => {
  return (
    <>
      {/* TOP BRAND BAR */}
      <div className="bg-white border-bottom shadow-sm">
        <div className="container d-flex align-items-center py-3">
                 </div>
      </div>

      {/* NAVBAR */}
      <Navbar role={role} logout={logout} />
    </>
  );
};

export default Header;
