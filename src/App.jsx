import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Header from "./Component/Header";
import Footer from "./Component/Footer";
import Home from "./Pages/Home";
import AdminDashboard from "./Pages/AdminDashboard";
import UserDashboard from "./Pages/UserDashboard";
import AddJob from "./Pages/AddJob";
import ShowJobs from "./Pages/ShowJobs";



function App() {
  // ✅ role defined properly
  const [role, setRole] = useState(null);

  const logout = () => {
    setRole(null);
  };

  return (
    <>
      <Header role={role} logout={logout} />
      <Footer />
      <div className="container mb-5 mt-3">
        {/* ✅ Routes is now defined */}
        <Routes>
          <Route path="/home" element={<Home/>}/>
          <Route path="/" element={<Login setRole={setRole} />} />
          <Route path="/login" element={<Login setRole={setRole} />} />
          <Route path="/register" element={<Register />} />
           <Route path="/admin" element={<AdminDashboard />} />
           <Route path="/user" element={<UserDashboard />} />
           <Route path="addjob" element={<AddJob/>}/>
           <Route path="/showjobs" element={<ShowJobs/>}/>
        </Routes>
      </div>

      <Footer />
    </>
  );
}

export default App;
