import { useState } from "react";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const API_KEY = "f61de91788254d31a2a103538251811";

  const fetchWeather = async () => {
    if (!city) return;
    try {
      setError(null);
      const response = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`
      );
      if (!response.ok) throw new Error("City not found");
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-center flex flex-col items-center">
      <h1 className="text-6xl font-bold mb-6 mt-30">Weather App</h1>

      <div className="flex gap-3 mb-6 justify-center">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="p-2 w-64 rounded-lg border border-gray-300"
        />
        <button
          onClick={fetchWeather}
          className="px-4 py-2 rounded-lg bg-green-600 text-white"
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-500 text-lg">{error}</p>}

      {weather && (
        <div className="w-80 bg-white p-6 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-semibold">{weather.location.name}</h2>
          <p className="text-gray-500 mb-2">{weather.location.region}, {weather.location.country}</p>
          <img src={weather.current.condition.icon} alt="weather icon" className="mx-auto" />
          <p className="text-4xl text-green-700 font-bold my-2">{weather.current.temp_c}°C</p>
          <p className="text-lg">{weather.current.condition.text}</p>
          <p className="mt-3 text-sm text-gray-700">Humidity: {weather.current.humidity}%</p>
          <p className="text-sm text-gray-700">Wind: {weather.current.wind_kph} kph</p>
        </div>
      )}
    </div>
  );
}