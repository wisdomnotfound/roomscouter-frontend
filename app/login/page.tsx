"use client";

import "./login.css";
import { useRouter } from "next/navigation";

export default function Login() {
  // =========================
  // NAVIGATION
  // =========================

  const router = useRouter();

  // =========================
  // LOGIN BUTTON
  // =========================

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    // Directly open Student Profile
    router.push("/profile");
  }

  // =========================
  // PAGE
  // =========================

  return (
    <main className="login-page">

      {/* =========================
    ROOMSCOUTER LOGO
========================= */}

<div className="login-logo">
  <img
    src="/Scouter.png"
    alt="ROOMSCOUTER Logo"
  />
</div>

      {/* LOGIN CARD */}
      <section className="login-card">

        <h1>LOG IN</h1>

        <form onSubmit={handleLogin}>

          {/* EMAIL BOX */}
          <div className="input-group">
            <span className="input-icon">✉</span>

            <input
              type="email"
              placeholder="Email Address"
            />
          </div>

          {/* PASSWORD BOX */}
          <div className="input-group">
            <span className="input-icon">🔒</span>

            <input
              type="password"
              placeholder="Password"
            />
          </div>

          {/* FORGOT PASSWORD */}
          <a href="#" className="forgot-password">
            Forgot Password?
          </a>

          {/* LOGIN BUTTON */}
          <button type="submit" className="login-button">
            LOGIN
          </button>

        </form>

        {/* REGISTER */}
        <div className="register-text">
          <span>Don't have an account?</span>
          <a href="/register">REGISTER</a>
        </div>

        {/* BACK HOME */}
        <a href="/" className="back-home">
          ← Back to Home
        </a>

      </section>

    </main>
  );
}