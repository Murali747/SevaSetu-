import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles.css";

function Booking() {
  const { service } = useParams();
  const navigate = useNavigate();

  const [problem, setProblem] = useState("");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [estimate, setEstimate] = useState(null);

  // 🔥 AI ESTIMATION LOGIC
  const getEstimate = () => {
    let price = 200;
    let time = "30 mins";

    const text = problem.toLowerCase();

    if (text.includes("leak")) {
      price = 300;
      time = "45 mins";
    } else if (text.includes("install")) {
      price = 800;
      time = "1.5 hours";
    } else if (text.includes("repair")) {
      price = 500;
      time = "1 hour";
    } else if (text.includes("deep")) {
      price = 1200;
      time = "3 hours";
    }

    // extra intelligence
    if (text.includes("urgent")) price += 200;

    setEstimate({ price, time });
  };

  const handleBooking = () => {
    const bookingData = {
      service,
      problem,
      address,
      date,
      timeSlot,
      estimate,
    };

    console.log("Booking:", bookingData);

    navigate("/confirm", { state: bookingData });
  };

  return (
    <div className="container">
      <h2>{service} Service</h2>

      <div className="booking-card">
        {/* Problem */}
        <textarea
          placeholder="Describe your problem..."
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
        />

        {/* Address */}
        <input
          placeholder="Enter Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        {/* Date */}
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {/* Time Slot */}
        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
        >
          <option value="">Select Time Slot</option>
          <option>8 AM - 10 AM</option>
          <option>10 AM - 12 PM</option>
          <option>12 PM - 2 PM</option>
          <option>2 PM - 4 PM</option>
          <option>4 PM - 6 PM</option>
        </select>

        {/* AI BUTTON */}
        <button className="primary-btn" onClick={getEstimate}>
          🤖 Get Price Estimate
        </button>

        {/* RESULT */}
        {estimate && (
          <div className="estimate-box">
            <h4>💰 ₹{estimate.price}</h4>
            <p>⏱ {estimate.time}</p>
          </div>
        )}

        {/* FINAL BOOK */}
        <button className="primary-btn" onClick={handleBooking}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default Booking;