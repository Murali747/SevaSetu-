import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useNavigate } from "react-router-dom";

const workers = [
  { name: "Ravi", rating: 4.8, dist: 0.8, lat: 16.5, lng: 80.6 },
  { name: "Suresh", rating: 4.6, dist: 1.2, lat: 16.51, lng: 80.61 },
  { name: "Kiran", rating: 4.9, dist: 0.5, lat: 16.49, lng: 80.59 },
];

export default function MapPage() {
  const nav = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>Find Nearby Workers</h2>

      <MapContainer center={[16.5, 80.6]} zoom={13} style={{ height: "300px" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {workers.map((w, i) => (
          <Marker key={i} position={[w.lat, w.lng]}>
            <Popup>
              <b>{w.name}</b><br />
              ⭐ {w.rating} | {w.dist} km
              <br />
              <button onClick={() => nav(`/booking/${w.name}`)}>
                Book
              </button>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}