import "./add-property.css";

export default function AddProperty() {
  return (
    <main className="add-property-page">

      {/* HEADER */}
      <nav className="add-property-nav">

        <img
          src="/Scouter.png"
          alt="ROOMSCOUTER"
          className="add-property-logo"
        />

        <div>
          <a href="/owner">Dashboard</a>
          <a href="/owner/profile">Profile</a>
        </div>

      </nav>


      {/* PAGE TITLE */}
      <section className="add-property-container">

        <h1>Add Property</h1>

        <p className="add-property-subtitle">
          Add your boarding house details and create a new listing.
        </p>


        {/* FORM */}
        <form className="property-form">

          {/* BASIC INFORMATION */}
          <section className="form-section">

            <h2>Basic Information</h2>

            <label>
              Property Name
              <input
                type="text"
                placeholder="Enter property name"
              />
            </label>

            <label>
              Description
              <textarea
                placeholder="Describe your boarding house"
                rows={5}
              />
            </label>

          </section>


          {/* LOCATION */}
          <section className="form-section">

            <h2>Location</h2>

            <label>
              Address
              <input
                type="text"
                placeholder="Enter complete address"
              />
            </label>

          </section>


          {/* RENTAL INFORMATION */}
          <section className="form-section">

            <h2>Rental Information</h2>

            <div className="form-row">

              <label>
                Room Type
                <select>
                  <option value="">
                    Select room type
                  </option>
                  <option>Single Room</option>
                  <option>Shared Room</option>
                  <option>Bed Space</option>
                </select>
              </label>

              <label>
                Monthly Rent
                <input
                  type="number"
                  placeholder="₱0.00"
                />
              </label>

            </div>

          </section>


          {/* FACILITIES */}
          <section className="form-section">

            <h2>Facilities</h2>

            <div className="checkbox-grid">

              <label>
                <input type="checkbox" />
                Wi-Fi
              </label>

              <label>
                <input type="checkbox" />
                Parking
              </label>

              <label>
                <input type="checkbox" />
                Kitchen
              </label>

              <label>
                <input type="checkbox" />
                Laundry Area
              </label>

              <label>
                <input type="checkbox" />
                Study Area
              </label>

              <label>
                <input type="checkbox" />
                CCTV
              </label>

            </div>

          </section>


          {/* UTILITIES */}
          <section className="form-section">

            <h2>Utilities</h2>

            <div className="checkbox-grid">

              <label>
                <input type="checkbox" />
                Water Included
              </label>

              <label>
                <input type="checkbox" />
                Electricity Included
              </label>

              <label>
                <input type="checkbox" />
                Internet Included
              </label>

            </div>

          </section>


          {/* HOUSE RULES */}
          <section className="form-section">

            <h2>House Rules</h2>

            <textarea
              placeholder="Enter house rules"
              rows={5}
            />

          </section>


          {/* PHOTOS */}
          <section className="form-section">

            <h2>Property Photos</h2>

            <input
              type="file"
              accept="image/*"
              multiple
            />

          </section>


          {/* BUTTONS */}
          <div className="form-buttons">

            <a
              href="/owner"
              className="cancel-button"
            >
              Cancel
            </a>

            <button
              type="submit"
              className="save-property-button"
            >
              Save Property
            </button>

          </div>

        </form>

      </section>

    </main>
  );
}