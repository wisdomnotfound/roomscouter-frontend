"use client";

import "./browse.css";

export default function Browse() {
  return (
    <main className="browse-page">

      {/* =========================
          NAVBAR
      ========================= */}

      <nav className="browse-nav">

        {/* LOGO */}
        <a href="/" className="browse-logo">
          <img
            src="/Scouter.png"
            alt="ROOMSCOUTER Logo"
          />
        </a>

        {/* NAVIGATION */}
        <div className="browse-nav-links">
          <a href="/">Home</a>
          <a href="/browse" className="active">Browse</a>
          <a href="/login">Login</a>
          <a href="/register">Register</a>
        </div>

      </nav>


      {/* =========================
          SEARCH HEADER
      ========================= */}

      <section className="browse-header">

        <h1>Find Your Perfect Boarding House</h1>

        <div className="browse-search">

          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search location, area or property name..."
          />

          <button>
            Search
          </button>

        </div>

      </section>


      {/* =========================
          MAIN BROWSE CONTENT
      ========================= */}

      <section className="browse-content">

        {/* =========================
            FILTERS
        ========================= */}

        <aside className="filters">

          <h2>Filters</h2>

          {/* PRICE */}
          <div className="filter-group">

            <label>Price Range (₱)</label>

            <div className="price-inputs">
              <input
                type="text"
                placeholder="Min"
              />

              <input
                type="text"
                placeholder="Max"
              />
            </div>

          </div>


          {/* DISTANCE */}
          <div className="filter-group">

            <label>Distance from Campus</label>

            <select>
              <option>Any distance</option>
              <option>Under 1 km</option>
              <option>1–2 km</option>
              <option>2–5 km</option>
            </select>

          </div>


          {/* ROOM TYPE */}
          <div className="filter-group">

            <label>Room Type</label>

            <select>
              <option>Any type</option>
              <option>Single Room</option>
              <option>Shared Room</option>
              <option>Bed Space</option>
            </select>

          </div>


          {/* FACILITIES */}
          <div className="filter-group">

            <label>Facilities</label>

            <div className="checkbox-list">

              <label>
                <input type="checkbox" />
                Wi-Fi
              </label>

              <label>
                <input type="checkbox" />
                Air Conditioning
              </label>

              <label>
                <input type="checkbox" />
                Private Bathroom
              </label>

              <label>
                <input type="checkbox" />
                Furnished
              </label>

              <label>
                <input type="checkbox" />
                Kitchen Access
              </label>

            </div>

          </div>


          {/* AVAILABILITY */}
          <div className="filter-group">

            <label>Availability</label>

            <select>
              <option>Any time</option>
              <option>Available now</option>
              <option>Available soon</option>
            </select>

          </div>


          {/* FILTER BUTTONS */}
          <div className="filter-buttons">

            <button className="apply-filters">
              Apply Filters
            </button>

            <button className="clear-filters">
              Clear All
            </button>

          </div>

        </aside>


        {/* =========================
            PROPERTY RESULTS
        ========================= */}

        <div className="property-results">

          {/* RESULTS HEADER */}
          <div className="results-header">

            <h2>234 properties found</h2>

            <select>
              <option>Most Relevant</option>
              <option>Lowest Price</option>
              <option>Highest Price</option>
              <option>Nearest Campus</option>
            </select>

          </div>


          {/* =========================
              PROPERTY CARD 1
          ========================= */}

          <article className="browse-card">

            <div className="browse-image">
              IMAGE
            </div>

            <div className="browse-card-info">

              <div className="card-title-row">

                <h3>Sunrise Boarding House</h3>

                <button className="favorite">
                  ♡
                </button>

              </div>

              <strong>₱3,500 / month</strong>

              <p>0.8 km from campus</p>

              <div className="property-features">
                <span>Wi-Fi</span>
                <span>Furnished</span>
                <span>AC</span>
              </div>

              <div className="property-rating">
                ★ 4.5 <span>(32)</span>
              </div>

            </div>

          </article>


          {/* =========================
              PROPERTY CARD 2
          ========================= */}

          <article className="browse-card">

            <div className="browse-image">
              IMAGE
            </div>

            <div className="browse-card-info">

              <div className="card-title-row">

                <h3>Maple Apartments</h3>

                <button className="favorite">
                  ♡
                </button>

              </div>

              <strong>₱4,500 / month</strong>

              <p>1.2 km from campus</p>

              <div className="property-features">
                <span>Wi-Fi</span>
                <span>Kitchen</span>
                <span>Furnished</span>
              </div>

              <div className="property-rating">
                ★ 4.7 <span>(18)</span>
              </div>

            </div>

          </article>


          {/* =========================
              PROPERTY CARD 3
          ========================= */}

          <article className="browse-card">

            <div className="browse-image">
              IMAGE
            </div>

            <div className="browse-card-info">

              <div className="card-title-row">

                <h3>Greenview Boarding House</h3>

                <button className="favorite">
                  ♡
                </button>

              </div>

              <strong>₱3,800 / month</strong>

              <p>1.5 km from campus</p>

              <div className="property-features">
                <span>Wi-Fi</span>
                <span>Private Bathroom</span>
              </div>

              <div className="property-rating">
                ★ 4.6 <span>(25)</span>
              </div>

            </div>

          </article>

        </div>

      </section>

    </main>
  );
}