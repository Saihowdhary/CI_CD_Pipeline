import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Login.css";

function Signup() {
   const [username, setusername] = useState("");
   const [password, setpassword] = useState("");

   const handelSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:3001/register", {username, password}).then((response) => {
      console.log(response).catch((err) => {
        console.log(err);
      })
    }
)
   }

  return (
    <main className="login-page signup-page">
      <section className="login-intro" aria-label="About Pulse">
        <Link className="login-brand" to="/" aria-label="Pulse home">
          <span className="brand-mark" aria-hidden="true">P</span>
          <span>pulse</span>
        </Link>

        <div className="intro-content">
          <span className="eyebrow">MAKE ROOM FOR MOMENTUM</span>
          <h1>Good work starts<br />with being in sync.</h1>
          <p>Bring your people and projects together in one workspace that moves with you.</p>

          <div className="live-status">
            <span className="status-dot" aria-hidden="true" />
            <span>All systems operational</span>
            <span className="status-divider" aria-hidden="true" />
            <span>Ready when you are</span>
          </div>
        </div>

        <span className="intro-caption">A little more in sync, every day.</span>
      </section>

      <section className="login-panel" aria-labelledby="signup-title">
        <div className="login-card">
          <span className="card-kicker">GET STARTED</span>
          <h2 id="signup-title">Create your account</h2>
          <p className="login-subtitle">A few details and you’ll be ready to go.</p>

          <form className="login-form" onSubmit={handelSubmit}>
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Choose a username"
              autoComplete="username"
              value={username}
              onChange={(e) => setusername(e.target.value)}
              required
            />

            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              required
            />

            <button type="submit">Create account <span aria-hidden="true">→</span></button>
          </form>

          <p className="signup-prompt">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
        <p className="login-footer">© 2025 Pulse. Built for better work.</p>
      </section>
    </main>
  );
}

export default Signup;