import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

// Ikon cuaca simple
const weatherIcons = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Mist: "🌫️",
  Smoke: "💨",
  Haze: "🌫️",
  Dust: "🌪️",
  Fog: "🌫️",
  Sand: "🌪️",
  Ash: "🌋",
  Squall: "🌬️",
  Tornado: "🌪️",
};

function App() {
  const [city, setCity] = useState("Jakarta");
  const [data, setData] = useState(null);

  const API_KEY = import.meta.env.VITE_API_URL;

  const fetchWeather = async (city) => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      console.log(response.data);
      setData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#37353E] px-4">
      <div className="bg-white/20 backdrop-blur-md rounded-2xl shadow-lg p-8 text-center w-full max-w-lg lg:max-w-4xl text-white">
        {/* Grid Layout untuk Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Search + City Info */}
          <div>
            {/* Search Bar */}
            <div className="flex items-center flex-col gap-2 mb-6 sm:flex-row w-full">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city..."
                className="w-full flex-1 px-4 py-2 rounded-lg border border-[#918d9c] focus:border-[#37353E] outline-none placeholder:text-gray-200 text-white text-center sm:text-left bg-transparent"
              />
              <button
                onClick={() => fetchWeather(city)}
                className="px-4 py-2 bg-[#715A5A] rounded-lg hover:bg-[#746464] transition w-full sm:w-fit"
              >
                Search
              </button>
            </div>

            {/* Info Utama */}
            {data && (
              <>
                <h1 className="text-3xl lg:text-4xl font-bold">
                  {data.name}, {data.sys?.country}
                </h1>
                <div className="text-7xl my-4">
                  {weatherIcons[data.weather[0]?.main] || "❔"}
                </div>
                <p className="text-xl font-semibold">{data.weather[0]?.main}</p>
                <p className="text-5xl font-bold mt-2">{data.main?.temp}°C</p>
              </>
            )}
          </div>

          {/* Detail Weather */}
          {data && (
            <div className="grid  sm:grid-cols-2 gap-4 text-sm lg:text-base">
              <div className="bg-white/10 rounded-lg p-4">
                <p>Humidity</p>
                <p className="font-bold">{data.main?.humidity}%</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <p>Wind</p>
                <p className="font-bold">{data.wind?.speed} m/s</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <p>Feels Like</p>
                <p className="font-bold">{data.main?.feels_like}°C</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <p>Pressure</p>
                <p className="font-bold">{data.main?.pressure} hPa</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
