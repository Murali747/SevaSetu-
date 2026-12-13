import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Confirm from "./pages/Confirm";

function App() {
  return (
    <BrowserRouter basename="/SevaSetu-">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking/:service" element={<Booking />} />
        <Route path="/confirm" element={<Confirm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;