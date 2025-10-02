import "./InfoCard.css";

const InfoCard = ({ name, distance, photo }) => {
  const fallback = "https://via.placeholder.com/100?text=No+Photo";

  return (
    <div className="info-card">
      <img src={photo || fallback} alt={name + " photo"} />
      <div>
        <h2>{name}</h2>
        {distance && <p>📏 {distance}m away</p>}
      </div>
    </div>
  );
};

export default InfoCard;
