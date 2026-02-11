import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  // 🔹 FIX: normalize role (ADMIN / Admin / admin → admin)
  const rawRole = localStorage.getItem("role");
  const role = rawRole ? rawRole.toLowerCase() : null;

  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container-fluid px-5">

        {/* Logo + Brand */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="EasyApply Logo"
            width="40"
            height="40"
            className="me-2"
          />
          <span className="fw-bold fs-4">EasyApply</span>
        </Link>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#easyNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="easyNav">
          <ul className="navbar-nav ms-auto align-items-center">

            {/* NOT LOGGED IN */}
            {!role && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/home">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Register</Link>
                </li>
              </>
            )}

            {/* ADMIN */}
            {role === "admin" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/admin">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/addjob">Add Jobs</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/showjobs">Show Jobs</Link>
                </li>
                <li className="nav-item ms-3">
                  <button className="btn btn-light btn-sm" onClick={logout}>
                    Logout
                  </button>
                </li>
              </>
            )}

            {/* USER */}
            {role === "user" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/user">Dashboard</Link>
                </li>

                 <li className="nav-item">
                  <Link className="nav-link" to="/showjobs">Show Jobs</Link>
                </li>
                <li className="nav-item ms-3">
                  <button className="btn btn-light btn-sm" onClick={logout}>
                    Logout
                  </button>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
