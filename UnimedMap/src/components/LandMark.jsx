import { Marker, Popup } from "react-leaflet";
import InfoCard from "./InfoCard/InfoCard.jsx";

function Landmark({ name, coords, distance, photo }) {
  return (
    <Marker position={coords}>
      <Popup>
        <InfoCard
          name={name}
          distance={distance ? `${distance} m away` : "Distance not available"}
          photo={photo || "https://via.placeholder.com/150"} // fallback image
        />
      </Popup>
    </Marker>
  );
}

export default Landmark;
