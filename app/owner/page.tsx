import "./owner.css";

export default function OwnerDashboard() {
  return (
    <main className="owner-dashboard">

      {/* HEADER */}
      <header className="owner-header">
        <img
          src="/Scouter.png"
          alt="ROOMSCOUTER"
          className="owner-logo"
        />

        <a href="/owner/profile" className="owner-profile">
          <span>Owner</span>

          <div className="profile-icon">
            <div className="avatar-head"></div>
            <div className="avatar-body"></div>
          </div>
        </a>
      </header>

      {/* WELCOME */}
      <section className="owner-welcome">
        <h2>Welcome back, Owner!</h2>
        <p>Manage your boarding house listings and inquiries.</p>
      </section>

      {/* SUMMARY CARDS */}
      <section className="owner-stats">

        <div className="owner-stat-card">
          <h3>My Listings</h3>
          <strong>3</strong>
        </div>

        <div className="owner-stat-card">
          <h3>Active Listings</h3>
          <strong>2</strong>
        </div>

        <div className="owner-stat-card">
          <h3>Inquiries</h3>
          <strong>5</strong>
        </div>

      </section>

      {/* MY PROPERTIES */}
      <section className="owner-properties">

        <div className="section-heading">
          <h2>My Properties</h2>

          <a href="/add-property" className="add-property-button">
            + Add Property
          </a>
        </div>

        {/* PROPERTY 1 */}
        <article className="owner-property">
          <div className="property-thumbnail">
            IMAGE
          </div>

          <div className="owner-property-info">
            <h3>Maple Boarding House</h3>
            <p>Near NVSU</p>
            <span className="status active-status">Active</span>
          </div>

          <div className="property-actions">
            <a href="/add-property">Edit</a>
            <a href="/browse">View</a>
          </div>
        </article>

        {/* PROPERTY 2 */}
        <article className="owner-property">
          <div className="property-thumbnail">
            IMAGE
          </div>

          <div className="owner-property-info">
            <h3>Sunrise Boarding House</h3>
            <p>Near NVSU</p>
            <span className="status active-status">Active</span>
          </div>

          <div className="property-actions">
            <a href="/add-property">Edit</a>
            <a href="/browse">View</a>
          </div>
        </article>

        {/* PROPERTY 3 */}
        <article className="owner-property">
          <div className="property-thumbnail">
            IMAGE
          </div>

          <div className="owner-property-info">
            <h3>Greenview Boarding House</h3>
            <p>Near NVSU</p>
            <span className="status draft-status">Draft</span>
          </div>

          <div className="property-actions">
            <a href="/add-property">Edit</a>
            <a href="/browse">View</a>
          </div>
        </article>

      </section>

    </main>
  );
}