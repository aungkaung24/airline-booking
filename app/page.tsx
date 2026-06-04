import Link from "next/link";

export default function Home() {
  return (
    <>
      <nav className="navbar">
        <Link href="/" className="logo">
          Dairy Flat Airways
        </Link>

        <div className="nav-links">
          <Link href="/search">Flights</Link>
          <Link href="/cancel">Manage Booking</Link>
          <Link href="/passenger">My Trips</Link>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-left">
            <p className="hero-tag">
              Private regional airline from Dairy Flat
            </p>

            <h1 className="hero-title">
              Fly smarter across New Zealand and beyond
            </h1>

            <p className="hero-text">
              Search scheduled flights, book seats,
              manage your booking, and view your
              passenger trips.
            </p>

            <div className="hero-buttons">
              <Link
                href="/search"
                className="primary-btn"
              >
                Book a Flight
              </Link>

              <Link
                href="/passenger"
                className="secondary-btn"
              >
                Find My Trip
              </Link>
            </div>
          </div>

          <div className="booking-card">
            <h2>Quick Booking</h2>

            <p>
              Search flights by route and travel
              date.
            </p>

            <Link
              href="/search"
              className="primary-btn"
            >
              Search Flights
            </Link>
          </div>
        </section>

        <section className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">
              ✈️
            </div>

            <h3>Scheduled Flights</h3>

            <p>
              Find flights to Sydney, Rotorua,
              Great Barrier Island, Chatham
              Islands, and Lake Tekapo.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              🎫
            </div>

            <h3>Easy Booking</h3>

            <p>
              Book available seats and receive a
              booking reference with invoice
              details.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              🧾
            </div>

            <h3>Manage Trips</h3>

            <p>
              Cancel bookings or search all
              flights linked to a passenger
              email.
            </p>
          </div>
                </section>

        <footer className="footer">
          <p>
            Compare and book regional airline flights across New Zealand
          </p>

          <p>
            © 2026 Dairy Flat Airways | Created by Aung Kaung Myat
          </p>
        </footer>
      </main>
    </>
  );
}