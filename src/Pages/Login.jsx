import Axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [login, setlogin] = useState({
    email: "",
    password: ""
  });

  function loginHandler(e) {
    const { name, value } = e.target;
    setlogin(old => ({ ...old, [name]: value }));
  }

  function userlogin(e) {
    e.preventDefault();

   Axios.post("http://localhost:8080/auth/login", login)
  .then((res) => {
    alert("Login Successfully");

    const role = res.data.role.toUpperCase(); // ⭐ FIX

    // localStorage.setItem("role", role);
    localStorage.setItem("role", role);
    //  localStorage.setItem("role", res.data.userId); //for userId
 localStorage.setItem("userId", res.data.userId);
    if (role === "ADMIN") {
      navigate("/admin");
    } else if (role === "USER") {
      navigate("/user");
    }
  })
  .catch((error) => {
    console.log(error);
    alert("Login Failed");
  });
}


  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg p-4" style={{ width: "400px" }}>

        {/* Title */}
        <h3 className="text-center text-primary fw-bold mb-4">
          Login to EasyApply
        </h3>

        <form onSubmit={userlogin}>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={login.email}
              placeholder="Enter your email"
              onChange={loginHandler}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              value={login.password}
              placeholder="Enter your password"
              onChange={loginHandler}
              required
            />
          </div>

          {/* Button */}
          <button type="submit" className="btn btn-primary w-100 fw-bold">
            Login
          </button>

          {/* Extra text */}
          <p className="text-center mt-3 mb-0 text-muted">
            Don’t have an account?{" "}
            <span
              className="text-primary fw-semibold"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Login;
