import MapView from "./components/MapView";
import Navbar from "./components/NavBar/NavBar";
import InfoCard from "./components/InfoCard/InfoCard";

function App() {
  return (
    <>
      <Navbar />
      <MapView />
      {/* Temporary test InfoCard */}
      <InfoCard
        name="Faculty of Medicine"
        distance={120}
        photo="https://via.placeholder.com/100"
      />
    </>
  );
}

export default App;
