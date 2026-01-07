import { useParams } from "react-router-dom";
import { useState } from "react";
import "../styles/Booking.css";

function Booking() {
  const { id } = useParams();
  const [tickets, setTickets] = useState(1);

  const price = 999;
  const total = tickets * price;

  const bookNow = () => {
    alert("✅ Booking Successful!\nEnjoy your event 🎉");
  };

  return (
    <div className="booking-box">
      <h2>Booking for Event #{id}</h2>

      <label>No of Tickets</label>
      <input
        type="number"
        min="1"
        value={tickets}
        onChange={(e) => setTickets(e.target.value)}
      />

      <h3>Total Amount: ₹{total}</h3>

      <button onClick={bookNow}>Pay & Book</button>
    </div>
  );
}

export default Booking;
