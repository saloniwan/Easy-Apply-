import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [user, setuser] = useState({
    uname: "",
    email: "",
    password: "",
    role: "",
    phoneNo: ""
  });

  function inputhandler(e) {
    const { name, value } = e.target;
    setuser(old => ({ ...old, [name]: value }));
  }

  function registerUser(e) {
    e.preventDefault();

    axios.post("http://localhost:8080/auth/saved", user)
      .then((res) => {
        alert("Registration Successful");
        navigate("/login");
        console.log(res.data);
      })
      .catch((error) => console.log(error));
  }

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg p-4" style={{ width: "420px" }}>
        
        {/* Title */}
        <h3 className="text-center mb-4 text-primary fw-bold">
          Create Account
        </h3>

        <form onSubmit={registerUser}>

          {/* Name */}
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
              name="uname"
              value={user.uname}
              onChange={inputhandler}
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              name="email"
              value={user.email}
              onChange={inputhandler}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              name="password"
              value={user.password}
              onChange={inputhandler}
              required
            />
          </div>

          {/* Role */}
          <div className="mb-3">
            <label className="form-label">Role</label>
            <select
              className="form-select"
              name="role"
              value={user.role}
              onChange={inputhandler}
              required
            >
              <option value="">Select role</option>
              <option value="User">User</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="form-label">Phone Number</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter phone number"
              name="phoneNo"
              value={user.phoneNo}
              onChange={inputhandler}
              required
            />
          </div>

          {/* Button */}
          <button className="btn btn-primary w-100 fw-bold">
            Sign Up
          </button>

          {/* Login link */}
          <p className="text-center mt-3 mb-0">
            Already have an account?{" "}
            <span
              className="text-primary fw-semibold"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Register;
