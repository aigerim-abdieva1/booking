import React, { useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [bookingId, setBookingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleBook = async () => {
    if (!name || !email || !from || !to) {
      alert("Заполните все поля");
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      alert("Введите корректный email (например: test@test.com)");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post("http://127.0.0.1:8000/api/bookings", {
        name,
        email,
        from,
        to,
      });

      const id = response.data?.booking?.id;
      setBookingId(id);

      alert("Бронирование сохранено! Теперь можно скачать PDF.");
    } catch (error) {
      if (error.response?.status === 422) {
        const errors = error.response.data.errors;
        const text = Object.entries(errors)
          .map(([field, msgs]) => `${field}: ${msgs.join(", ")}`)
          .join("\n");
        alert(text);
      } else {
        console.error(error);
        alert("Ошибка сервера");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPdf = () => {
    if (!bookingId) return;
    window.open(`http://127.0.0.1:8000/api/bookings/${bookingId}/pdf`, "_blank");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Booking system</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
      <br /><br />

      <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
      <br /><br />

      <button onClick={handleBook} disabled={loading}>
        {loading ? "Saving..." : "Book"}
      </button>

      <span style={{ marginLeft: "12px" }} />

      <button onClick={handleDownloadPdf} disabled={!bookingId}>
        Download PDF
      </button>

      {bookingId && (
        <div style={{ marginTop: "12px" }}>
          Saved booking ID: <b>{bookingId}</b>
        </div>
      )}
    </div>
  );
}

export default App;
