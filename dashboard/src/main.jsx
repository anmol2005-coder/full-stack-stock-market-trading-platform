import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

import "./index.css";
import Home from "./components/Home.jsx";

const SIGNUP_URL = `${import.meta.env.VITE_FRONTEND_URL || "https://zerodha-frontend-sigma-ebon.vercel.app"}/signup`;
const BACKEND_URL = import.meta.env.VITE_API_URL || "https://zerodha-backend-cqix.onrender.com";

function ProtectedDashboard() {
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");

    if (urlToken) {
      localStorage.setItem("token", urlToken);
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    const token = localStorage.getItem("token");

    // Set default Authorization header for ALL axios requests in the dashboard
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }

    axios
      .post(
        `${BACKEND_URL}/`,
        {},
        {
          withCredentials: true,
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      )
      .then(({ data }) => {
        if (data.status) {
          localStorage.setItem("username", data.user);
          setVerified(true);
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("username");
          delete axios.defaults.headers.common["Authorization"];
          window.location.href = SIGNUP_URL;
        }
      })
      .catch(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        delete axios.defaults.headers.common["Authorization"];
        window.location.href = SIGNUP_URL;
      });
  }, []);

  if (!verified) {
    return null;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProtectedDashboard />
  </StrictMode>
);