import React from "react";
import "./home.css";
import profileImg from "./../../assets/profile.png";
import { useNavigate } from "react-router-dom";
function Home() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.clear("authToken");
    localStorage.clear("user");
    navigate("/auth/login");
  };
  return (
    <div className="container">
      <div className="content">
        <div className="text">
          <h6>Welcome to</h6>
          <h1 style={{ color: "#6358DC" }}>Unstop</h1>
        </div>
        <div className="profile">
          <div className="profileImg">
            <img src={profileImg} alt="" />
          </div>
          <div className="detail">
            <h2 style={{ color: "#6358DC" }}>Michael Dam</h2>
            <h5>example@gmail.com</h5>
            <h4>Female</h4>
          </div>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </div>
  );
}

export default Home;
