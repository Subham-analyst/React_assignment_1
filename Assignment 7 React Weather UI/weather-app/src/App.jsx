import WeatherCard from './WeatherCard'
import './App.css'

const weatherData = [
  { city: "Kolkata", temperature: 32, condition: "Sunny", icon: "☀️" },
  { city: "London", temperature: 12, condition: "Cloudy", icon: "☁️" },
  { city: "Tokyo", temperature: 22, condition: "Rainy", icon: "🌧️" },
  { city: "Moscow", temperature: -5, condition: "Snowy", icon: "❄️" },
  { city: "Mumbai", temperature: 28, condition: "Thunderstorm", icon: "⛈️" },
  { city: "Delhi", temperature: 18, condition: "Foggy", icon: "🌫️" },
  { city: "Sydney", temperature: 25, condition: "Windy", icon: "💨" },
  { city: "Dubai", temperature: 40, condition: "Clear", icon: "🌞" },
]

function App() {
  return (
    <div className="app">
      {weatherData.map((w, i) => (
        <WeatherCard key={i} {...w} />
      ))}
    </div>
  )
}

export default App
