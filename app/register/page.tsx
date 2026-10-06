"use client";

import "./register.css";
import { useRouter } from "next/navigation";



export default function Register() {

  // =========================
  // NAVIGATION
  // =========================

  const router = useRouter();

  // =========================
  // REGISTER BUTTON
  // =========================

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    // After creating the account, return to Login
    router.push("/login");
  }

  // =========================
  // REGISTER PAGE
  // =========================

  return (
    <main className="register-page">

      {/* =========================
          ROOMSCOUTER LOGO
      ========================= */}

      <div className="register-logo">
        <img
          src="/Scouter.png"
          alt="ROOMSCOUTER Logo"
        />
      </div>


      {/* =========================
          REGISTER CARD
      ========================= */}

      <section className="register-card">

        {/* TITLE */}
        <h1>REGISTER</h1>


        {/* =========================
            REGISTER FORM
        ========================= */}

        <form onSubmit={handleRegister}>

          {/* FULL NAME */}
          <div className="register-input">
            <span className="register-icon">👤</span>

            <input
              type="text"
              placeholder="Full Name"
            />
          </div>


          {/* EMAIL */}
          <div className="register-input">
            <span className="register-icon">✉</span>

            <input
              type="email"
              placeholder="Email Address"
            />
          </div>


          {/* PASSWORD */}
          <div className="register-input">
            <span className="register-icon">🔒</span>

            <input
              type="password"
              placeholder="Password"
            />
          </div>


          {/* CONFIRM PASSWORD */}
          <div className="register-input">
            <span className="register-icon">🔒</span>

            <input
              type="password"
              placeholder="Confirm Password"
            />
          </div>


          {/* ROLE */}
          <p className="role-title">I am a:</p>

          <div className="role-options">

            <label>
              <input
                type="radio"
                name="role"
                value="student"
              />
              Student
            </label>

            <label>
              <input
                type="radio"
                name="role"
                value="owner"
              />
              Owner
            </label>

          </div>


          {/* CREATE ACCOUNT */}
          <button
            type="submit"
            className="create-account-button"
          >
            CREATE ACCOUNT
          </button>

        </form>


        {/* =========================
            LOGIN LINK
        ========================= */}

        <div className="login-text">
          <span>Already have an account?</span>

          <a href="/login">
            LOGIN
          </a>
        </div>


        {/* =========================
            BACK HOME
        ========================= */}

        <a href="/" className="register-back-home">
          ← Back to Home
        </a>

      </section>

    </main>
  );
}