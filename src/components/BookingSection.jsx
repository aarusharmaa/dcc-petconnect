import "../styles/booking.css";
import { useState } from "react";

const data = {
  Gurugram: [
    "DCC Animal Hospital, Gurugram",
    "DCC Pet Clinic, Sector 45",
  ],
  "New Delhi": [
    "DCC Animal Hospital, GK2",
    "DCC Animal Hospital, Uday Park",
  ],
  Jaipur: [
    "DCC Animal Hospital, Jaipur",
  ],
  Rewari: [
    "DCC Animal Clinic, Rewari",
  ],
};

export default function BookingSection() {
  const [activeCity, setActiveCity] = useState("Jaipur");

  return (
    <div className="booking">
      <h1>Select your preferred facility</h1>

      <div className="filters">
        <div className="dropdown">Select Location</div>
        <div className="dropdown">Facility</div>
      </div>

      <div className="booking-grid">
        {/* LEFT SIDE */}
        <div className="cities">
          {Object.keys(data).map((city) => (
            <div
              key={city}
              className={`city ${activeCity === city ? "active" : ""}`}
              onClick={() => setActiveCity(city)}
            >
              {city}
            </div>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="facilities">
          {data[activeCity].map((item, i) => (
            <div key={i} className="facility-card">
              {item}
            </div>
          ))}
        </div>
      </div>

      <h1 className="services-title">Select your preferred services</h1>

      <p className="services-desc">
        If you are unsure on the service you would need to book for your pet,
        please select Consultation (General).
      </p>
    </div>
  );
}