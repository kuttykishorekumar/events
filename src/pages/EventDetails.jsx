import { useLocation, useNavigate } from "react-router-dom";
import "../styles/EventDetails.css";

function EventDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Safety check (direct URL open panna)
  if (!state) {
    return <h2 style={{ textAlign: "center" }}>No Event Selected</h2>;
  }

  const handleBook = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      alert("Please login to continue");
      navigate("/auth");
    } else {
      navigate("/tickets", { state });
    }
  };

  return (
    <div className="details-page">
      <div className="details-container">

        {/* Image */}
        <div className="details-image">
          <img src={state.img} alt={state.name} />
        </div>

        {/* Info */}
        <div className="details-info">
          <h2>{state.name}</h2>

          <p>📅 {state.date}</p>
          <p>📍 {state.location}</p>
          <p>⏱ Duration: 2 Hours</p>

          <h3 className="price">₹{state.price} onwards</h3>

          <button className="book-btn" onClick={handleBook}>
            Book Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default EventDetails;
