import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/Tickets.css";

function Tickets() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [count, setCount] = useState(1);

  if (!state) {
    return <h2 style={{ padding: "20px" }}>No Event Selected</h2>;
  }

  const totalPrice = count * state.price;

  const confirmBooking = () => {
    alert(
      `🎉 Booking Confirmed!\n\nEvent: ${state.name}\nTickets: ${count}\nTotal: ₹${totalPrice}`
    );
    navigate("/");
  };

  return (
    <div className="ticket-page">
      <div className="ticket-card">

        {/* Left */}
        <img src={state.img} alt={state.name} className="ticket-img" />

        {/* Right */}
        <div className="ticket-info">
          <h2>{state.name}</h2>
          <p>📅 {state.date}</p>
          <p>📍 {state.location}</p>

          <div className="ticket-counter">
            <button onClick={() => count > 1 && setCount(count - 1)}>-</button>
            <span>{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>

          <p className="price">
            ₹{state.price} x {count}
          </p>

          <h3>Total: ₹{totalPrice}</h3>

          <button className="confirm-btn" onClick={confirmBooking}>
            Confirm Booking
          </button>
        </div>

      </div>
    </div>
  );
}

export default Tickets;
