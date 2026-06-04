"use client";

import Link from "next/link";
import { useState } from "react";

export default function CancelPage() {
  const [bookingRef, setBookingRef] = useState("");
  const [booking, setBooking] = useState<any>(null);
  const [message, setMessage] = useState("");

  async function findBooking(e: React.FormEvent) {
    e.preventDefault();

    try {
      const res = await fetch(
        `/api/bookings?bookingRef=${bookingRef}`
      );

      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (!res.ok) {
        setMessage(data.error || "Booking not found.");
        setBooking(null);
        return;
      }

      setBooking(data.booking);
      setMessage("");
    } catch (error) {
      setMessage("Something went wrong.");
      setBooking(null);
    }
  }

  async function cancelBooking() {
    try {
      const res = await fetch("/api/bookings/cancel", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookingRef,
        }),
      });

      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (!res.ok) {
        setMessage(data.error || "Cancel failed.");
        return;
      }

      setMessage("Booking cancelled successfully.");
      setBooking(null);
      setBookingRef("");
    } catch (error) {
      setMessage("Something went wrong.");
    }
  }

  return (
    <>
      <nav className="navbar">
        <Link href="/" className="logo">
          Dairy Flat Airways
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/search">Flights</Link>
          <Link href="/passenger">My Trips</Link>
        </div>
      </nav>

      <main className="page-shell">
        <section className="page-banner">
          <h1>Manage Booking</h1>
          <p>
            Find your booking details before cancelling your
            flight.
          </p>
        </section>

        <section className="page-panel">
          <form
            onSubmit={findBooking}
            className="airline-form"
          >
            <div>
              <label>Booking Reference</label>

              <input
                type="text"
                placeholder="Example: BK123456"
                value={bookingRef}
                onChange={(e) =>
                  setBookingRef(e.target.value)
                }
                required
              />
            </div>

            <button className="primary-btn">
              Find Booking
            </button>
          </form>

          {message && (
            <div
              className={`message ${
                message.includes("successfully")
                  ? "success-message"
                  : "error-message"
              }`}
            >
              {message}
            </div>
          )}

          {booking && (
            <div
              className="flight-card"
              style={{ marginTop: "30px" }}
            >
              <h3>{booking.flightNo}</h3>

              <p className="flight-route">
                {booking.originName} →{" "}
                {booking.destinationName}
              </p>

              <p className="flight-info">
                Passenger: {booking.passengerName}
                <br />
                Email: {booking.passengerEmail}
                <br />
                Seats: {booking.seats}
                <br />
                Booking Ref: {booking.bookingRef}
                <br />
                Depart:{" "}
                {new Date(
                  booking.depart
                ).toLocaleString()}
                <br />
                Arrive:{" "}
                {new Date(
                  booking.arrive
                ).toLocaleString()}
              </p>

              <p className="flight-price">
                ${booking.total}
              </p>

              <button
                className="primary-btn"
                onClick={cancelBooking}
                style={{ marginTop: "20px" }}
              >
                Confirm Cancel Booking
              </button>
            </div>
          )}
        </section>
      </main>
    </>
  );
}