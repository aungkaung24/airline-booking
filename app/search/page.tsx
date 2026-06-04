"use client";

import Link from "next/link";
import { useState } from "react";

export default function SearchPage() {
  const [origin, setOrigin] = useState("NZNE");
  const [destination, setDestination] = useState("YSSY");
  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  async function searchFlights(e: React.FormEvent) {
    e.preventDefault();
    setMessage("Searching flights...");

    const res = await fetch(
      `/api/schedules?orig=${origin}&dest=${destination}&date1=${date1}&date2=${date2}`
    );

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.error || "Could not search flights.");
      return;
    }

    setResults(data.schedules);
    setMessage(data.schedules.length ? "" : "No flights found.");
  }

  return (
    <>
      <nav className="navbar">
        <Link href="/" className="logo">Dairy Flat Airways</Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/cancel">Manage Booking</Link>
          <Link href="/passenger">My Trips</Link>
        </div>
      </nav>

      <main className="page-shell">
        <section className="page-banner">
          <h1>Search Flights</h1>
          <p>Choose your route and travel dates to find available flights.</p>
        </section>

        <section className="page-panel">
          <form onSubmit={searchFlights} className="airline-form">
            <div>
              <label>Origin</label>
              <select value={origin} onChange={(e) => setOrigin(e.target.value)}>
                <option value="NZNE">NZNE - Dairy Flat</option>
                <option value="YSSY">YSSY - Sydney</option>
                <option value="NZRO">NZRO - Rotorua</option>
                <option value="NZGB">NZGB - Great Barrier Island</option>
                <option value="NZCI">NZCI - Chatham Islands</option>
                <option value="NZTL">NZTL - Lake Tekapo</option>
              </select>
            </div>

            <div>
              <label>Destination</label>
              <select value={destination} onChange={(e) => setDestination(e.target.value)}>
                <option value="YSSY">YSSY - Sydney</option>
                <option value="NZNE">NZNE - Dairy Flat</option>
                <option value="NZRO">NZRO - Rotorua</option>
                <option value="NZGB">NZGB - Great Barrier Island</option>
                <option value="NZCI">NZCI - Chatham Islands</option>
                <option value="NZTL">NZTL - Lake Tekapo</option>
              </select>
            </div>

            <div>
              <label>From Date</label>
              <input type="date" value={date1} onChange={(e) => setDate1(e.target.value)} required />
            </div>

            <div>
              <label>To Date</label>
              <input type="date" value={date2} onChange={(e) => setDate2(e.target.value)} required />
            </div>

            <button className="primary-btn">Search Flights</button>
          </form>

          {message && <div className="message error-message">{message}</div>}

          <div className="flight-grid">
            {results.map((f) => (
              <div className="flight-card" key={f._id}>
                <h3>{f.flightNo}</h3>
                <p className="flight-route">{f.originName} → {f.destinationName}</p>
                <p className="flight-info">
                  Depart: {new Date(f.depart).toLocaleString()}<br />
                  Arrive: {new Date(f.arrive).toLocaleString()}<br />
                  Aircraft: {f.aircraft}<br />
                  Seats left: {f.seatsLeft}/{f.capacity}
                </p>
                <p className="flight-price">${f.price}</p>
                <Link href={`/book/${f._id}`} className="primary-btn">Book Flight</Link>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
