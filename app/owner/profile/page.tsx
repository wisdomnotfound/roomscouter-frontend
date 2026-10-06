import "./profile.css";

export default function OwnerProfile() {
  return (
    <main className="owner-profile-page">

      {/* HEADER */}
      <nav className="owner-profile-nav">
        <img
          src="/Scouter.png"
          alt="ROOMSCOUTER"
          className="owner-logo"
        />

        <div className="owner-profile-links">
          <a href="/owner">Dashboard</a>

          <a href="/owner/profile" className="active">
            Profile
          </a>
        </div>
      </nav>

      {/* PROFILE CONTENT */}
      <section className="owner-profile-container">

       

        <div className="owner-profile-card">

          {/* PROFILE IMAGE */}
          <div className="owner-avatar">
            <div className="avatar-head"></div>
            <div className="avatar-body"></div>
          </div>

          {/* OWNER NAME */}
          <h2>Owner Name</h2>

          <p className="owner-email">
            owner@email.com
          </p>

          {/* EDIT BUTTON */}
          <button className="edit-owner-profile">
            Edit Profile
          </button>

          {/* PROFILE OPTIONS */}
          <div className="owner-profile-menu">

            <a href="/owner">
              <span>My Properties</span>
              <span>›</span>
            </a>

            <a href="/add-property">
              <span>Add Property</span>
              <span>›</span>
            </a>

            <a href="#">
              <span>Inquiries</span>
              <span>›</span>
            </a>

            <a href="#">
              <span>Account Settings</span>
              <span>›</span>
            </a>

            <a href="#" className="owner-logout">
              <span>Logout</span>
              <span>›</span>
            </a>

          </div>

          {/* BACK */}
          <a href="/owner" className="back-owner-dashboard">
            ← Back to Dashboard
          </a>

        </div>

      </section>

    </main>
  );
}