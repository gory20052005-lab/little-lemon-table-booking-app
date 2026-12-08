import { useState } from "react";
import "./App.css";

const AVAILABLE_TIMES = ["17:00", "18:00", "19:00", "20:00", "21:00"];

function App() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState("Birthday");
  const [guestName, setGuestName] = useState("");
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmation(null);

    if (!date) {
      setError("Please select a reservation date.");
      return;
    }

    const guestCount = Number(guests);
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 10) {
      setError("Number of guests must be between 1 and 10.");
      return;
    }

    if (!guestName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    setError("");
    setConfirmation({
      name: guestName.trim(),
      date,
      time,
      guests: guestCount,
      occasion,
    });
  };

  return (
    <main className="booking-page">
      <header className="booking-header">
        <h1>Little Lemon</h1>
        <p>Reserve a table for your dining experience.</p>
      </header>

      <section aria-labelledby="booking-heading" className="booking-card">
        <h2 id="booking-heading">Table Booking Form</h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="res-date">Choose date</label>
            <input
              id="res-date"
              name="res-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="res-time">Choose time</label>
            <select
              id="res-time"
              name="res-time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            >
              {AVAILABLE_TIMES.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="guests">Number of guests</label>
            <input
              id="guests"
              name="guests"
              type="number"
              min="1"
              max="10"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="occasion">Occasion</label>
            <select
              id="occasion"
              name="occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
            >
              <option value="Birthday">Birthday</option>
              <option value="Anniversary">Anniversary</option>
              <option value="Casual Dining">Casual Dining</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="guest-name">Full name</label>
            <input
              id="guest-name"
              name="guest-name"
              type="text"
              placeholder="Enter your name"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              required
            />
          </div>

          {error && (
            <p role="alert" className="error-msg">
              {error}
            </p>
          )}

          <button type="submit" className="submit-btn">
            Reserve Table
          </button>
        </form>

        {confirmation && (
          <div role="status" className="confirmation-box">
            <h3>Booking Confirmed</h3>
            <p>
              Thank you, <strong>{confirmation.name}</strong>. Your table for{" "}
              <strong>{confirmation.guests}</strong> guest(s) on{" "}
              <strong>{confirmation.date}</strong> at{" "}
              <strong>{confirmation.time}</strong> ({confirmation.occasion}) is
              reserved.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;