import "./admin.css";

export default function AdminDashboard() {
  return (
    <main className="admin-dashboard">

      {/* =========================
          HEADER
      ========================= */}

      <header className="admin-header">

        <img
          src="/Scouter.png"
          alt="ROOMSCOUTER"
          className="admin-logo"
        />

        <div className="admin-profile">
          <span>Admin</span>

          <div className="admin-avatar">
            ●
          </div>
        </div>

      </header>


      {/* =========================
          WELCOME
      ========================= */}

      <section className="admin-welcome">

        <h2>Welcome back, Admin!</h2>

        <p>
          Manage users, properties, and boarding house listings.
        </p>

      </section>


      {/* =========================
          SUMMARY
      ========================= */}

      <section className="admin-stats">

        <div className="admin-stat-card">
          <h3>Total Users</h3>
          <strong>25</strong>
        </div>

        <div className="admin-stat-card">
          <h3>Total Properties</h3>
          <strong>18</strong>
        </div>

        <div className="admin-stat-card">
          <h3>Pending Listings</h3>
          <strong>4</strong>
        </div>

        <div className="admin-stat-card">
          <h3>Reports</h3>
          <strong>2</strong>
        </div>

      </section>


      {/* =========================
          MANAGEMENT
      ========================= */}

      <section className="admin-management">

        <div className="admin-section-heading">
          <h2>Management</h2>
        </div>

        <div className="admin-management-grid">

          <a
            href="/admin/users"
            className="admin-management-card"
          >
            <h3>Users</h3>
            <p>Manage student and owner accounts.</p>
            <span>Manage →</span>
          </a>

          <a
            href="/admin/properties"
            className="admin-management-card"
          >
            <h3>Properties</h3>
            <p>Review and manage boarding house listings.</p>
            <span>Manage →</span>
          </a>

          <a
            href="/admin/reports"
            className="admin-management-card"
          >
            <h3>Reports</h3>
            <p>Review reported users and properties.</p>
            <span>Review →</span>
          </a>

          <a
            href="/admin/settings"
            className="admin-management-card"
          >
            <h3>Settings</h3>
            <p>Manage system settings and administration.</p>
            <span>Open →</span>
          </a>

        </div>

      </section>


      {/* =========================
          RECENT LISTINGS
      ========================= */}

      <section className="admin-listings">

        <div className="admin-section-heading">

          <h2>Recent Listings</h2>

          <a href="/admin/properties">
            View All
          </a>

        </div>


        <article className="admin-listing">

          <div className="admin-listing-image">
            IMAGE
          </div>

          <div className="admin-listing-info">

            <h3>Maple Boarding House</h3>

            <p>
              Submitted by Owner
            </p>

          </div>

          <span className="admin-status pending">
            Pending
          </span>

        </article>


        <article className="admin-listing">

          <div className="admin-listing-image">
            IMAGE
          </div>

          <div className="admin-listing-info">

            <h3>Sunrise Boarding House</h3>

            <p>
              Submitted by Owner
            </p>

          </div>

          <span className="admin-status approved">
            Approved
          </span>

        </article>

      </section>

    </main>
  );
}