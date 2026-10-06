import "./properties.css";

export default function AdminProperties() {
  return (
    <main className="admin-properties-page">

      {/* HEADER */}
      <header className="admin-properties-header">

        <img
          src="/Scouter.png"
          alt="ROOMSCOUTER"
          className="admin-properties-logo"
        />

        <div className="admin-properties-nav">
          <a href="/admin">Dashboard</a>
          <span>Admin</span>
        </div>

      </header>


      {/* CONTENT */}
      <section className="admin-properties-container">

        {/* TITLE */}
        <div className="properties-title">

          <div>
            <h2>Properties</h2>

            <p>
              Review and manage boarding house listings.
            </p>
          </div>

          <a href="/admin" className="back-admin">
            ← Dashboard
          </a>

        </div>


        {/* FILTER */}
        <div className="property-filter">

          <input
            type="text"
            placeholder="Search property..."
          />

          <select>
            <option>All Status</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>

        </div>


        {/* PROPERTY LIST */}
        <div className="admin-property-list">

          {/* MAPLE */}
          <article className="admin-property-card">

            <div className="admin-property-image">
              IMAGE
            </div>

            <div className="admin-property-info">

              <h3>Maple Boarding House</h3>

              <p>Near NVSU</p>

              <p>₱3,000/month</p>

              <span className="property-status pending-status">
                Pending
              </span>

            </div>

            <div className="admin-property-actions">

              <button>
                View
              </button>

              <button className="approve-button">
                Approve
              </button>

              <button className="reject-button">
                Reject
              </button>

            </div>

          </article>


          {/* SUNRISE */}
          <article className="admin-property-card">

            <div className="admin-property-image">
              IMAGE
            </div>

            <div className="admin-property-info">

              <h3>Sunrise Boarding House</h3>

              <p>Near NVSU</p>

              <p>₱3,500/month</p>

              <span className="property-status approved-status">
                Approved
              </span>

            </div>

            <div className="admin-property-actions">

              <button>
                View
              </button>

              <button className="reject-button">
                Remove
              </button>

            </div>

          </article>

        </div>

      </section>

    </main>
  );
}