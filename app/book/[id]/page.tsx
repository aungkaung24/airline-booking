"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";

type Schedule = {
  _id: string;
  flightNo: string;
  origin: string;
  originName: string;
  destination: string;
  destinationName: string;
  depart: string;
  arrive: string;
  aircraft: string;
  capacity: number;
  price: number;
  seatsLeft: number;
};

export default function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  const [flight, setFlight] = useState<Schedule | null>(null);
  const [passengerName, setPassengerName] = useState("");
  const [passengerEmail, setPassengerEmail] = useState("");
  const [seats, setSeats] = useState(1);
  const [invoice, setInvoice] = useState<any>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadFlight() {
      const res = await fetch(`/api/schedules/${id}`);
      const data = await res.json();
      setFlight(data.schedule);
    }

    loadFlight();
  }, [id]);

  async function makeBooking(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scheduleId: id, passengerName, passengerEmail, seats }),
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.error || "Booking failed.");
      return;
    }

    setInvoice(data.invoice);
    setMessage("");
  }

  if (!flight) {
    return <main className="page-shell">Loading...</main>;
  }

  return (
    <>
      <nav className="navbar">
        <a href="/" className="logo">Dairy Flat Airways</a>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/search">Flights</Link>
          <Link href="/cancel">Manage Booking</Link>
          <Link href="/passenger">My Trips</Link>
        </div>
      </nav>

      <main className="page-shell">
        <section className="page-banner">
          <h1>Book Flight {flight.flightNo}</h1>
          <p>{flight.originName} to {flight.destinationName}</p>
        </section>

        <section className="page-panel">
          <div className="flight-card">
            <h3>Flight Summary</h3>
            <p className="flight-route">{flight.originName} → {flight.destinationName}</p>
            <p className="flight-info">
              Depart: {new Date(flight.depart).toLocaleString()}<br />
              Arrive: {new Date(flight.arrive).toLocaleString()}<br />
              Aircraft: {flight.aircraft}<br />
              Seats left: {flight.seatsLeft}/{flight.capacity}
            </p>
            <p className="flight-price">${flight.price}</p>
          </div>

          {invoice ? (
            <div className="message success-message">
              <h2>Booking Confirmed</h2>
              <p><strong>Reference:</strong> {invoice.bookingRef}</p>
              <p><strong>Passenger:</strong> {invoice.passengerName}</p>
              <p><strong>Email:</strong> {invoice.passengerEmail}</p>
              <p><strong>Total:</strong> ${invoice.total}</p>
            </div>
          ) : (
            <form onSubmit={makeBooking} className="airline-form" style={{ marginTop: "30px" }}>
              <div>
                <label>Passenger Name</label>
                <input
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label>Email</label>
                <input
                  type="email"
                  value={passengerEmail}
                  onChange={(e) => setPassengerEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label>Seats</label>
                <input
                  type="number"
                  min="1"
                  max={flight.seatsLeft}
                  value={seats}
                  onChange={(e) => setSeats(Number(e.target.value))}
                  required
                />
              </div>

              <button className="primary-btn">Confirm Booking</button>
            </form>
          )}

          {message && <div className="message error-message">{message}</div>}
        </section>
      </main>
    </>
  );
}