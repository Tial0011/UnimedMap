import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import Landmark from "./LandMark.jsx";

function MapView() {
  const [position, setPosition] = useState(null);
  const [distance, setDistance] = useState(null);

  // Example landmark (dummy coords, replace later with real school landmarks)
  const library = {
    name: "Library",
    coords: [7.285, 5.145],
    photo: null,
  };

  // Track user location
  function LocationTracker() {
    const map = useMapEvents({
      locationfound(e) {
        console.log("My location:", e.latlng); // Debug log
        setPosition(e.latlng);

        // Zoom to user location
        map.setView(e.latlng, 18);

        // Calculate distance to library
        const libLatLng = L.latLng(library.coords[0], library.coords[1]);
        const dist = e.latlng.distanceTo(libLatLng);
        setDistance(Math.round(dist));
      },
    });

    useEffect(() => {
      map.locate({ watch: true, enableHighAccuracy: true });
    }, [map]);

    return null;
  }

  return (
    <MapContainer
      center={[7.285, 5.145]} // default center = Unimed Ondo
      zoom={17}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      <LocationTracker />

      {position && (
        <Marker position={position}>
          <Popup>You are here</Popup>
        </Marker>
      )}

      <Landmark
        name={library.name}
        coords={library.coords}
        distance={distance}
        photo={library.photo}
      />
    </MapContainer>
  );
}

export default MapView;
