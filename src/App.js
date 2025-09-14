// App.jsx
import React, { useEffect, useState } from "react";
import LoginPage from "./pages/login/Login";
import HomePage from "./pages/home/Home";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

function App() {
  // const [isAuthenticated, setIsAuthenticated] = useState(false);

  // useEffect(() => {
  //   const token = localStorage.getItem("authToken");
  //   setIsAuthenticated(!!token);
  //   console.log("useEffect token", token);
  // }, []);
  const token = localStorage.getItem("authToken"); // directly read
  const isAuthenticated = !!token;

  console.log("isAuthenticated", isAuthenticated);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/login" element={<LoginPage />} />
        <Route
          path="/home"
          element={
            isAuthenticated ? <HomePage /> : <Navigate to="/auth/login" />
          }
        />
        <Route path="*" element={<Navigate to="/auth/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
