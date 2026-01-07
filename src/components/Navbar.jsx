import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav style={styles.nav}>
      {/* Left */}
      <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        Pick Your Show 🎈
      </h2>

      {/* Center buttons */}
      <div style={styles.center}>
        <button style={styles.btn} onClick={() => navigate("/")}>
          Home<span>🏠</span>
        </button>
        <button style={styles.btn} onClick={() => navigate("/events")}>
          Events <span>🎉</span>
        </button>
        <button style={styles.btn} onClick={() => navigate("/sports")}>
          Sports <span>🏏</span>
        </button>
      </div>

      {/* Right */}
      <button style={styles.signup} onClick={() => navigate("/auth")}>
        Login / Signup
      </button>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",   // 👈 reduced (40px romba perusu)
    backgroundColor: "#222",
    color: "#fff",
  },
  center: {
    display: "flex",
    gap: "20px",
  },
  btn: {
    background: "transparent",
    border: "1px solid #fff",
    color: "#fff",
    padding: "6px 14px",
    cursor: "pointer",
    borderRadius: "4px",
  },
  signup: {
    background: "#fff",
    color: "#222",
    border: "none",
    padding: "6px 16px",
    cursor: "pointer",
    borderRadius: "4px",
    fontWeight: "bold",
  },
};

export default Navbar;
