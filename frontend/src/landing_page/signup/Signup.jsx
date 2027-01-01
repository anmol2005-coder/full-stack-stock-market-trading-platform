import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [isLogin, setIsLogin] = useState(false);
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    username: "",
  });
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const { email, password, username } = inputValue;

  const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
  const dashboardUrl = import.meta.env.VITE_DASHBOARD_URL?.replace(/\/+$/, "");

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (!apiUrl || !dashboardUrl) {
      setError("Missing VITE_API_URL or VITE_DASHBOARD_URL configuration.");
      return;
    }

    const url = isLogin ? `${apiUrl}/login` : `${apiUrl}/signup`;
    const payload = isLogin ? { email, password } : { email, password, username };

    try {
      const { data } = await axios.post(url, payload, {
        withCredentials: true,
      });

      if (data.success) {
        if (data.token) {
          localStorage.setItem("token", data.token);
        }
        setSuccessMsg(data.message || "Success! Redirecting...");
        setTimeout(() => {
          const redirectUrl = data.token
            ? `${dashboardUrl}/?token=${encodeURIComponent(data.token)}`
            : dashboardUrl;
          window.location.href = redirectUrl;
        }, 500);
      } else {
        setError(data.message || "Authentication failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center py-5">
      <div
        className="card border-0 shadow-sm p-4 p-md-5"
        style={{ maxWidth: "460px", width: "100%", borderRadius: "10px" }}
      >
        <div className="text-center mb-4">
          <h2 className="fw-semibold mb-2">
            {isLogin ? "Log in to your account" : "Create your account"}
          </h2>
          <p className="text-muted small mb-0">
            {isLogin
              ? "Welcome back! Log in to access the Zerodha trading dashboard."
              : "Sign up to access the Zerodha trading dashboard."}
          </p>
        </div>

        {error && <div className="alert alert-danger py-2 small">{error}</div>}
        {successMsg && <div className="alert alert-success py-2 small">{successMsg}</div>}

        <form onSubmit={handleSubmit} autoComplete="off">
          {!isLogin && (
            <div className="mb-3">
              <label htmlFor="username" className="form-label small fw-medium">
                Username
              </label>
              <input
                type="text"
                name="username"
                id="username"
                className="form-control py-2"
                placeholder="Enter your username"
                autoComplete="off"
                value={username}
                onChange={handleOnChange}
                required
              />
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="email" className="form-label small fw-medium">
              Email address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              className="form-control py-2"
              placeholder="you@example.com"
              autoComplete="off"
              value={email}
              onChange={handleOnChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label small fw-medium">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              className="form-control py-2"
              placeholder="Enter a strong password"
              autoComplete="new-password"
              value={password}
              onChange={handleOnChange}
              minLength={6}
              required
            />
            {!isLogin && (
              <div className="form-text" style={{ fontSize: "0.75rem" }}>
                Must be at least 6 characters.
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 py-2 mt-2 fw-medium"
            style={{ backgroundColor: "#0d6efd", borderRadius: "6px" }}
          >
            {isLogin ? "Log in & Go to Dashboard" : "Sign up & Go to Dashboard"}
          </button>
        </form>

        <div className="text-center mt-4 small text-muted">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            className="btn btn-link p-0 align-baseline text-decoration-none small"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setSuccessMsg("");
              setInputValue({ email: "", password: "", username: "" });
            }}
          >
            {isLogin ? "Sign up here" : "Log in to continue"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Signup;