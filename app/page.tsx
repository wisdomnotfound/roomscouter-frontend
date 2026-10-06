import "./landing.css";
export default function Home() {
  return (
    <main>
      {/* NAVBAR */}
      <nav>
        <div className="brand">
        <img src="/Scouter.png" alt="ROOMSCOUTER Logo" className="site-logo" />
       
        </div>

        <div>
          <a href="/" className="active">Home</a>
          <a href="/browse">Browse</a>
          <a href="/about">About</a>
          <a href="/login">Login</a>
          <a href="/register">Register</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Perfect Boarding House</h1>

          <p>
            Safe, comfortable, and affordable rooms
            <br />
            for students and young professionals.
          </p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name, address, or description..."
            />

            <button>Search</button>
          </div>
        </div>

        {/* BLANK IMAGE AREA */}
        <div className="hero-image"></div>
      </section>

      {/* FEATURED BOARDING HOUSES */}
      <section className="featured">
        <h2>FEATURED BOARDING HOUSE</h2>

        <div className="property-grid">

          {/* CARD 1 */}
          <article className="property-card">
            <div className="property-image">
              IMAGE
            </div>

            <div className="property-info">
              <h3>Maple Boarding House</h3>
              <p>📍 Near NVSU</p>
              <strong>₱3,000/month</strong>
            </div>
          </article>

          {/* CARD 2 */}
          <article className="property-card">
            <div className="property-image">
              IMAGE
            </div>

            <div className="property-info">
              <h3>Sunrise Boarding House</h3>
              <p>📍 Near NVSU</p>
              <strong>₱3,500/month</strong>
            </div>
          </article>

          {/* CARD 3 */}
          <article className="property-card">
            <div className="property-image">
              IMAGE
            </div>

            <div className="property-info">
              <h3>Greenview Boarding House</h3>
              <p>📍 Near NVSU</p>
              <strong>₱4,000/month</strong>
            </div>
          </article>

        </div>

        {/* SEE MORE */}
        <a href="/browse" className="see-more">
          SEE MORE →
        </a>
      </section>
    </main>
  );
}
