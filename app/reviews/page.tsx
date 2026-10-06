// =========================================
// REVIEWS PAGE
// =========================================

"use client";

import "./reviews.css";

export default function Reviews() {
  return (
    <main className="reviews-page">

      {/* =========================================
          NAVBAR
          ========================================= */}
      <nav className="reviews-nav">

        {/* LOGO */}
        <a href="/" className="reviews-logo">
          <img src="/Scouter.png" alt="ROOMSCOUTER" />
        </a>

        {/* PROFILE BUTTON */}
        <a href="/profile" className="reviews-profile-link">
          ●
        </a>

      </nav>


      {/* =========================================
          PAGE HEADER
          ========================================= */}
      <section className="reviews-header">

        <h1>My Reviews</h1>

        <p>
          Reviews you have submitted for boarding houses.
        </p>

      </section>


      {/* =========================================
          REVIEW LIST
          ========================================= */}
      <section className="reviews-list">


        {/* =========================================
            REVIEW 1
            ========================================= */}
        <article className="review-card">

          <h2>Sunrise Boarding House</h2>

          <p className="review-date">
            Reviewed September 28, 2026
          </p>

          <div className="review-rating">
            ★ 4.5
          </div>

          <p className="review-text">
            The place is clean and comfortable. It is also
            close to campus, which makes it convenient for students.
          </p>

          <button className="edit-review">
            Edit Review
          </button>

        </article>


        {/* =========================================
            REVIEW 2
            ========================================= */}
        <article className="review-card">

          <h2>Maple Apartments</h2>

          <p className="review-date">
            Reviewed September 20, 2026
          </p>

          <div className="review-rating">
            ★ 4.0
          </div>

          <p className="review-text">
            The rooms are spacious and the area is quiet.
            The facilities are also useful for students.
          </p>

          <button className="edit-review">
            Edit Review
          </button>

        </article>

      </section>


      {/* =========================================
          BACK TO PROFILE
          ========================================= */}
      <a href="/profile" className="reviews-back-profile">
        ← Back to Profile
      </a>

    </main>
  );
}