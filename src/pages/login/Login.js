import React, { useEffect, useState } from "react";
import "./../login/login.css";
import illustration from "./../../assets/Illustration.png";
import { BsFillKeyFill } from "react-icons/bs";
import { FaUserCircle } from "react-icons/fa";
import { AiOutlineMail, AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import fb from "./../../assets/fb.png";
import google from "./../../assets/google.png";
import { useNavigate } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      navigate("/home", { replace: true });
    }
  }, [navigate]);
  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Validation function
  const validate = () => {
    let newErrors = {};

    if (formData.username !== "emilys") {
      newErrors.username = "Username must be 'emilys'";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      newErrors.email = "Invalid email format (e.g., example@gmail.com)";
    }

    if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("submit data =>", formData);

    if (!validate()) return;
    try {
      const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username, // required
          password: formData.password, // required
          email: formData.email || "", // optional
          expiresInMins: 30, // optional
        }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Login success:", data);

        // store token + user
        localStorage.setItem("authToken", data.accessToken);
        localStorage.setItem("user", JSON.stringify(data));
        navigate("/home");
      } else {
        console.error(" Login failed:", data);
        alert(data.message || "Invalid login details");
      }
    } catch (error) {
      console.error("Error connecting to API:", error);
    }
  };

  return (
    <div className="container">
      <div className="left">
        <img src={illustration} alt="" />
      </div>

      <div className="right">
        <div className="form">
          {/* Welcome Section */}
          <div className="welcome">
            <h3>Welcome to</h3>
            <h3
              style={{ color: "#6358DC", fontWeight: "bold", fontSize: "30px" }}
            >
              Unstop
            </h3>
          </div>

          <div className="btn">
            <button>
              <img src={google} alt="" style={{ height: "18px" }} />
              Login with Google
            </button>
            <button>
              <img src={fb} alt="" style={{ height: "18px" }} />
              Login with Facebook
            </button>
          </div>

          {/* Divider */}
          <div className="line">
            <div
              style={{
                backgroundColor: "rgba(147,147,147,0.2)",
                height: "1px",
                width: "12.5vw",
              }}
            ></div>
            <h3 style={{ fontWeight: "300" }}>OR</h3>
            <div
              style={{
                backgroundColor: "rgba(147,147,147,0.2)",
                height: "1px",
                width: "12.5vw",
              }}
            ></div>
          </div>

          {/* Form */}
          <div className="form-container">
            <form onSubmit={handleLogin}>
              {/* Username */}
              {errors.username && <p className="error">{errors.username}</p>}

              <div className="input-container">
                <div className="icon">
                  <FaUserCircle />
                </div>
                <input
                  type="text"
                  name="username"
                  placeholder="emilys"
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>

              {/* Email */}
              {errors.email && <p className="error">{errors.email}</p>}
              <div className="input-container">
                <div className="icon">
                  <AiOutlineMail />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              {/* Password */}
              {errors.password && <p className="error">{errors.password}</p>}
              <div className="input-container">
                <div className="icon">
                  <BsFillKeyFill />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="********"
                  value={formData.password}
                  onChange={handleChange}
                />
                <div
                  className="eye-icon"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="check">
                <div>
                  <input type="checkbox" id="remember" />
                  <label htmlFor="remember"> Remember me</label>
                </div>
                <div>
                  <h4>Forgot Password?</h4>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="input-container"
                style={{
                  border: "none",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "#6358DC",
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                Login
              </button>

              {/* Register */}
              <div className="register">
                <h6>Do not have an account?</h6>
                <h6 style={{ color: "#6358DC" }}>Register</h6>
              </div>
            </form>

            {/* Show API Response for debugging */}
            {apiResponse && (
              <pre
                style={{
                  background: "#eee",
                  padding: "10px",
                  marginTop: "10px",
                }}
              >
                {JSON.stringify(apiResponse, null, 2)}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
