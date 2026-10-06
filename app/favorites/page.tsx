"use client";

import "./favorites.css";

export default function Favorites() {
  return (
    <main className="favorites-page">

      {/* =========================
          NAVBAR
      ========================= */}

      <nav className="favorites-nav">

        {/* LOGO */}
        <a href="/" className="favorites-logo">
          <img
            src="/Scouter.png"
            alt="RoomScouter"
          />
        </a>

        {/* PROFILE ICON */}
        <a href="/profile" className="profile-link">
          <span>●</span>
        </a>

      </nav>


      {/* =========================
          PAGE TITLE
      ========================= */}

      <section className="favorites-header">

        <h1>
          My Favorites <span>(3)</span>
        </h1>

      </section>


      {/* =========================
          FAVORITES GRID
      ========================= */}

      <section className="favorites-grid">


        {/* =========================
            FAVORITE CARD 1
        ========================= */}

        <article className="favorite-card">

          {/* IMAGE */}
          <div className="favorite-image">
            IMAGE

            <button className="favorite-heart">
              ♥
            </button>
          </div>

          {/* INFORMATION */}
          <div className="favorite-info">

            <h2>
              Sunrise Boarding House
            </h2>

            <strong>
              ₱3,500 / month
            </strong>

            <p>
              0.8 km from campus
            </p>

            <div className="favorite-features">
              Wi-Fi · Furnished · AC
            </div>

            <div className="favorite-rating">
              ★ 4.5 <span>(32)</span>
            </div>

          </div>

        </article>


        {/* =========================
            FAVORITE CARD 2
        ========================= */}

        <article className="favorite-card">

          {/* IMAGE */}
          <div className="favorite-image">
            IMAGE

            <button className="favorite-heart">
              ♥
            </button>
          </div>

          {/* INFORMATION */}
          <div className="favorite-info">

            <h2>
              Riverside Rooms
            </h2>

            <strong>
              ₱3,800 / month
            </strong>

            <p>
              1.0 km from campus
            </p>

            <div className="favorite-features">
              Wi-Fi · Furnished · AC
            </div>

            <div className="favorite-rating">
              ★ 4.7 <span>(26)</span>
            </div>

          </div>

        </article>


        {/* =========================
            FAVORITE CARD 3
        ========================= */}

        <article className="favorite-card">

          {/* IMAGE */}
          <div className="favorite-image">
            IMAGE

            <button className="favorite-heart">
              ♥
            </button>
          </div>

          {/* INFORMATION */}
          <div className="favorite-info">

            <h2>
              Maple Apartments
            </h2>

            <strong>
              ₱4,500 / month
            </strong>

            <p>
              1.2 km from campus
            </p>

            <div className="favorite-features">
              Wi-Fi · Kitchen · Furnished
            </div>

            <div className="favorite-rating">
              ★ 4.2 <span>(18)</span>
            </div>

          </div>

        </article>


      </section>

    </main>
  );
}