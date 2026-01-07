import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <div className="hero">
        <h1>
          Welcome  &#128591; to
        </h1>
        <p> KK Event Management Platform</p>
      </div>

      {/* CARDS SECTION */}
      <div className="card-container">
        {/* EVENTS CARD */}
        <div className="home-card" onClick={() => navigate("/events")}>
          <img src="/images/eve.jpg" alt="Events" />
          <div className="card-content">
            <h3>Events</h3>
            <p>Workshops, symposiums & cultural programs</p>
            <button>Explore</button>
          </div>
        </div>

        {/* SPORTS CARD */}
        <div className="home-card" onClick={() => navigate("/sports")}>
          <img src="/images/bca.jpg" alt="Sports" />
          <div className="card-content">
            <h3>Sports</h3>
            <p>Inter & Intra college sports events</p>
            <button>Explore</button>
          </div>
        </div>

        {/* ABOUT US CARD */}
        <div className="home-card" onClick={() => navigate("/about")}>
          <img src="/images/abo.jpg" alt="About Us" />
          <div className="card-content">
            <h3>About Us</h3>
            <p>Easy, fast & secure ticket booking platform</p>
            <button>Know More</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
