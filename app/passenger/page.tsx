"use client";

import Link from "next/link";
import { useState } from "react";

export default function PassengerPage() {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  async function findBookings(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch(`/api/passengers/${email}`);
    const data = await res.json();

    if (!res.ok) {
      setMessage(data.error || "Could not find bookings.");
      return;
    }

    setBookings(data.bookings);
    setMessage(data.bookings.length ? "" : "No bookings found.");
  }

  return (
    <>
      <nav className="navbar">
        <a href="/" className="logo">Dairy Flat Airways</a>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/search">Flights</Link>
          <Link href="/cancel">Manage Booking</Link>
        </div>
      </nav>

      <main className="page-shell">
        <section className="page-banner">
          <h1>Find My Trip</h1>
          <p>Enter your passenger email to view your active bookings.</p>
        </section>

        <section className="page-panel">
          <form onSubmit={findBookings} className="airline-form">
            <div>
              <label>Passenger Email</label>
              <input
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button className="primary-btn">Find Bookings</button>
          </form>

          {message && <div className="message error-message">{message}</div>}

          <div className="flight-grid">
            {bookings.map((b) => (
              <div className="flight-card" key={b.bookingRef}>
                <h3>{b.flightNo}</h3>
                <p className="flight-route">{b.originName} → {b.destinationName}</p>
                <p className="flight-info">
                  Booking Ref: {b.bookingRef}<br />
                  Seats: {b.seats}<br />
                  Depart: {new Date(b.depart).toLocaleString()}<br />
                  Arrive: {new Date(b.arrive).toLocaleString()}
                </p>
                <p className="flight-price">${b.total}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}