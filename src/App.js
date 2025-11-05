import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [weatherData, setWeatherData] = useState([]);
  const [form, setForm] = useState({
    city: "",
    country: "",
    unit: "°C",
    temperature: "",
    feelsLike: "",
    condition: "",
    humidity: "",
    wind: "",
  });

  // Load saved cards
  useEffect(() => {
    const saved = localStorage.getItem("weatherData");
    if (saved) setWeatherData(JSON.parse(saved));
  }, []);

  // Save cards
  useEffect(() => {
    localStorage.setItem("weatherData", JSON.stringify(weatherData));
  }, [weatherData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleAdd = () => {
    if (!form.city.trim()) {
      alert("City name is required!");
      return;
    }
    const newCard = {
      ...form,
      id: Date.now(),
      time: new Date().toISOString(),
    };
    setWeatherData([...weatherData, newCard]);
    setForm({
      city: "",
      country: "",
      unit: "°C",
      temperature: "",
      feelsLike: "",
      condition: "",
      humidity: "",
      wind: "",
    });
  };

  const handleRemove = (id) => {
    setWeatherData(weatherData.filter((card) => card.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all cards?")) {
      setWeatherData([]);
      localStorage.removeItem("weatherData");
    }
  };

  const timeAgo = (isoTime) => {
    const diff = Math.floor((Date.now() - new Date(isoTime)) / 60000);
    return diff === 0 ? "just now" : `${diff} min ago`;
  };

  
  return (
  <div className="app">
    <div className="header-card">
      <h1>🌦 Weather Cards Grid</h1>

      <div className="form">
        <input name="city" placeholder="City *" value={form.city} onChange={handleChange} />
        <input name="country" placeholder="Country" value={form.country} onChange={handleChange} />
        <input name="temperature" placeholder="Temperature" value={form.temperature} onChange={handleChange} />
        <input name="feelsLike" placeholder="Feels Like" value={form.feelsLike} onChange={handleChange} />
        <input name="condition" placeholder="Condition (Rain, Clear...)" value={form.condition} onChange={handleChange} />
        <input name="humidity" placeholder="Humidity %" value={form.humidity} onChange={handleChange} />
        <input name="wind" placeholder="Wind speed" value={form.wind} onChange={handleChange} />
        <select name="unit" value={form.unit} onChange={handleChange}>
          <option value="°C">°C</option>
          <option value="°F">°F</option>
        </select>
        <button onClick={handleAdd}>Add</button>
        <button className="clear-btn" onClick={handleClearAll}>Clear All</button>
      </div>
    </div>

    {weatherData.length === 0 ? (
      <div className="empty-state">
        <p>No cards yet ☁️</p>
        <p>Enter city details above and click <strong>Add</strong> to create your first weather card!</p>
      </div>
    ) : (
      <div className="grid">
        {weatherData.map((card) => (
          <div key={card.id} className="weather-card">
            <div className="card-header">
              <h2>{card.city}, {card.country}</h2>
              <p className="time">{timeAgo(card.time)}</p>
            </div>
            <div className="card-body">
              <h1 className="temp">{Math.round(card.temperature)}{card.unit}</h1>
              <p>Feels like: {Math.round(card.feelsLike)}{card.unit}</p>
              <p>Condition: {card.condition}</p>
              <p>Humidity: {card.humidity}%</p>
              <p>Wind: {card.wind} km/h</p>
            </div>
            <button className="remove" onClick={() => handleRemove(card.id)}>Remove</button>
          </div>
        ))}
      </div>
    )}
  </div>
);

  
}

export default App;
