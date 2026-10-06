"use client";

import "./profile.css";

export default function StudentProfile() {
  return (
    <main className="profile-page">

      {/* =========================
          NAVBAR
      ========================= */}

      <nav className="profile-nav">

        <a href="/" className="profile-logo">
          <img
            src="/Scouter.png"
            alt="ROOMSCOUTER Logo"
          />
        </a>

        <div className="profile-nav-links">
          <a href="/">Home</a>
          <a href="/browse">Browse</a>
          <a href="/profile" className="active">
            Profile
          </a>
        </div>

      </nav>


      {/* =========================
          PROFILE CARD
      ========================= */}

      <section className="profile-card">

        {/* PROFILE INFORMATION */}

        <div className="profile-info">

          <div className="profile-avatar">
            <div className="avatar-head"></div>
            <div className="avatar-body"></div>
          </div>

          <h2>Student</h2>

          <p className="profile-email">
            student@email.com
          </p>

          <button className="edit-profile-button">
            Edit Profile
          </button>

        </div>


        {/* =========================
            PROFILE MENU
        ========================= */}

        <div className="profile-menu">

          <a href="/favorites" className="profile-menu-item">
            <span className="menu-icon">♥</span>

            <span className="menu-text">
              My Favorites
            </span>

            <span className="menu-arrow">
              ›
            </span>
          </a>

          <a href="/reviews" className="profile-menu-item">
            <span className="menu-icon">★</span>

            <span className="menu-text">
              My Reviews
            </span>

            <span className="menu-arrow">
              ›
            </span>
          </a>

          <button className="profile-menu-item">
            <span className="menu-icon">⚙</span>
            <span className="menu-text">Account Settings</span>
            <span className="menu-arrow">›</span>
          </button>

          <button className="profile-menu-item logout-item">
            <span className="menu-icon">⇥</span>
            <span className="menu-text">Logout</span>
          </button>

        </div>

      </section>


      {/* =========================
          BACK HOME
      ========================= */}

      <a href="/" className="profile-back-home">
        ← Back to Home
      </a>

    </main>
  );
}