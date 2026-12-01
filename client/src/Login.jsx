import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";
import axios from "axios";

function Login() {
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const username = formData.get("username");
    const password = formData.get("password");

    try {
      await axios.post("http://localhost:3001/login", { username, password });
      window.location.href = "/EmployeeDetails";
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        "Unable to reach the login server. Check that the backend is running."
      );
    }
  };

  return (
    <main className="login-page">
      <section className="login-intro" aria-label="Welcome">
        <a className="login-brand" href="/" aria-label="Pulse home">
          <span className="brand-mark" aria-hidden="true">P</span>
          <span>pulse</span>
        </a>

        <div className="intro-content">
          <span className="eyebrow">YOUR WORKSPACE, IN SYNC</span>
          <h1>Everything moving.<br />Everyone connected.</h1>
          <p>Sign in to pick up right where your team is making progress.</p>

          <div className="live-status">
            <span className="status-dot" aria-hidden="true" />
            <span>All systems operational</span>
            <span className="status-divider" aria-hidden="true" />
            <span>Updated just now</span>
          </div>
        </div>

        <span className="intro-caption">A little more in sync, every day.</span>
      </section>

      <section className="login-panel" aria-labelledby="login-title">
        <div className="login-card">
          <span className="card-kicker">WELCOME BACK</span>
          <h2 id="login-title">Sign in to Pulse</h2>
          <p className="login-subtitle">Enter your details to access your workspace.</p>

          <form className="login-form" onSubmit={handleSubmit}>
            {errorMessage && (
              <p className="login-error" role="alert">{errorMessage}</p>
            )}

            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Your username"
              autoComplete="username"
              required
            />

            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />

            <button type="submit">Sign in <span aria-hidden="true">→</span></button>
          </form>

          <p className="signup-prompt">
            New to Pulse? <Link to="/register">Create an account</Link>
          </p>
        </div>
        <p className="login-footer">© 2025 Pulse. Built for better work.</p>
      </section>
    </main>
  );
}

export default Login;
