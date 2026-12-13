import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";

const services = [
  { name: "Electrician", icon: "⚡" },
  { name: "Plumber", icon: "🚰" },
  { name: "Cleaning", icon: "🧹" },
  { name: "AC Repair", icon: "❄️" },
];

function Home() {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFindNearby = () => {
    setLoading(true);

    setTimeout(() => {
      setLocation("Amaravati 📍");
      setLoading(false);
    }, 1500);
  };

  const choosePlan = (plan) => {
    localStorage.setItem("plan", plan);
    alert(plan + " Activated!");
  };

  return (
    <div className="container">
      
      {/* HERO */}
      <div className="hero">
        <h2>SevaSetu</h2>
        <p>Fast. Smart. Reliable home services.</p>

        <button className="primary-btn" onClick={handleFindNearby}>
          Find Nearby
        </button>

        {loading && <p className="status">Detecting location...</p>}
        {location && (
          <p className="location">Services available in {location}</p>
        )}
      </div>

      {/* SERVICES */}
      <h3>Available Services</h3>

      <div className="services-grid">
        {services.map((s, i) => (
          <div
            key={i}
            className="service-card"
            onClick={() => navigate(`/booking/${s.name}`)}
          >
            <span className="icon">{s.icon}</span>
            <h4>{s.name}</h4>
          </div>
        ))}
      </div>

      {/* 🔥 SUBSCRIPTION SECTION */}
      <h3 style={{ marginTop: "40px" }}>Subscription Plans</h3>

      <div className="plans-grid">
        <div className="plan-card">
          <h4>Basic Care</h4>
          <p>✔ 2 Plumber Visits</p>
          <p>⏳ 2 Months</p>
          <h3>₹499</h3>
          <button
            className="primary-btn"
            onClick={() => choosePlan("Basic Care")}
          >
            Choose Plan
          </button>
        </div>

        <div className="plan-card highlight">
          <h4>Home Plus</h4>
          <p>✔ 2 Plumber + 1 Electrician</p>
          <p>⏳ 3 Months</p>
          <h3>₹999</h3>
          <button
            className="primary-btn"
            onClick={() => choosePlan("Home Plus")}
          >
            Choose Plan
          </button>
        </div>

        <div className="plan-card">
          <h4>Premium Care</h4>
          <p>✔ 15 Minor Fixes</p>
          <p>⚡ Priority Service</p>
          <p>⏳ 6 Months</p>
          <h3>₹1999</h3>
          <button
            className="primary-btn"
            onClick={() => choosePlan("Premium Care")}
          >
            Choose Plan
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;