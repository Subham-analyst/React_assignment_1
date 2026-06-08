function WeatherCard({ city, temperature, condition, icon }) {
  return (
    <div className="weather-card">
      <h2 className="city">{city}</h2>
      <p className="temp">{temperature}°C</p>
      <p className="icon">{icon}</p>
      <p className="condition">{condition}</p>
    </div>
  );
}

export default WeatherCard;
