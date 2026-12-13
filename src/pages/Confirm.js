import { useLocation, useNavigate } from "react-router-dom";
import "../styles.css";

function Confirm() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <h2>No booking found</h2>;

  return (
    <div className="container center">
      <h2>✅ Booking Confirmed</h2>

      <div className="booking-summary">
        <p><b>Service:</b> {state.service}</p>
        <p><b>Problem:</b> {state.problem}</p>
        <p><b>Address:</b> {state.address}</p>
        <p><b>Date:</b> {state.date}</p>
        <p><b>Time Slot:</b> {state.timeSlot}</p>

        {state.estimate && (
          <>
            <p><b>Estimated Price:</b> ₹{state.estimate.price}</p>
            <p><b>Time Required:</b> {state.estimate.time}</p>
          </>
        )}
      </div>

      <button className="primary-btn" onClick={() => navigate("/")}>
        Back Home
      </button>
    </div>
  );
}

export default Confirm;