
// import axios from "axios";
// import { useState } from "react";

import axios from "axios";
import { useState } from "react"
import "./weather.css";



// function App() {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState(null);

//   const handleSearch = async () => {
//     if (!city.trim()) {
//       alert("Please enter a city name");
//       return;
//     }

//     try {
//       const response = await axios.get(
//         `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`
//       );

//       console.log(response.data);
//       setWeather(response.data);
//     } catch (error) {
//       console.log(error);
//       setWeather(null);
//       alert("Unable to fetch city data");
//     }
//   };

//   return (
//     <div>
//       <h1>Hello Weather</h1>

//       <h2>City Name: {city}</h2>

//       <input
//         type="text"
//         value={city}
//         placeholder="Enter City Name"
//         onChange={(event) => setCity(event.target.value)}
//       />

//       <button onClick={handleSearch}>Search Weather</button>

//       {weather?.results?.length > 0 ? (
//         <div>
//           <h3>{weather.results[0].name}</h3>
//           <p>Country: {weather.results[0].country}</p>
//           <p>Latitude: {weather.results[0].latitude}</p>
//           <p>Longitude: {weather.results[0].longitude}</p>
//         </div>
//       ) : weather ? (
//         <p>City not found. Try another name.</p>
//       ) : null}
//     </div>
//   );
// }

// export default App;



// import { useState } from "react";
// import axios from "axios";
// import "./weather.css";

// function App() {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState(null);

//   const handleSearch = async () => {
//     if (!city.trim()) {
//       alert("Please enter a city name");
//       return;
//     }

//     try {
//       const response = await axios.get(
//         `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`
//       );

//       console.log(response.data);
//       setWeather(response.data);
//     } catch (error) {
//       console.log(error);
//       setWeather(null);
//       alert("Unable to fetch city data");
//     }
//   };

//   return (
//     <div className="weather-container">
//       <h1>🌤️ Weather App</h1>

//       <p className="subtitle">
//         Search a city to get its location details
//       </p>

//       <input
//         type="text"
//         value={city}
//         placeholder="Enter a city name..."
//         onChange={(event) => setCity(event.target.value)}
//       />

//       <button onClick={handleSearch}>
//         Search Weather
//       </button>

//       {weather?.results?.length > 0 ? (
//         <div className="weather-result">
//           <h2>📍 {weather.results[0].name}</h2>

//           <p>
//             Country: {weather.results[0].country}
//           </p>

//           <p>
//             Latitude: {weather.results[0].latitude}
//           </p>

//           <p>
//             Longitude: {weather.results[0].longitude}
//           </p>
//         </div>
//       ) : weather ? (
//         <p className="message">
//           City not found. Try another name.
//         </p>
//       ) : null}
//     </div>
//   );
// }

// export default App;


function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!city.trim()) {
      alert("Please enter a city name");
      return;
    }

    setLoading(true);
    setWeather(null);
    setForecast(null);

    try {
     
      const response = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`
      );

      console.log(response.data);

      
      if (!response.data.results?.length) {
        alert("City not found");
        return;
      }

      const location = response.data.results[0];
      setWeather(location);

      // Step 3: Weather forecast fetch karo
      const weatherResponse = await axios.get(
        "https://api.open-meteo.com/v1/forecast",
        {
          params: {
            latitude: location.latitude,
            longitude: location.longitude,
            daily: "precipitation_probability_max,rain_sum",
            timezone: "auto",
            forecast_days: 1
          }
        }
      );

      console.log(weatherResponse.data);
      setForecast(weatherResponse.data.daily);

    } catch (error) {
      console.log(error);
      setWeather(null);
      setForecast(null);
      alert("Unable to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-container">
      <h1>🌦️ Weather App</h1>
      <p className="subtitle">
        Check the rain forecast for your city
      </p>

      <input type="text"value={city}  placeholder="Enter city name..."onChange={(event) => setCity(event.target.value)}/>

      <button onClick={handleSearch} disabled={loading}> {loading ? "Loading..." : "Search Weather"} </button>

      {/* City details */}
      {weather && (
        <div className="weather-result">
          <h2>📍 {weather.name}</h2>
          <p>Country: {weather.country}</p>
          <p>Latitude: {weather.latitude}</p>
          <p>Longitude: {weather.longitude}</p>
        </div>
      )}

      {/* Rain forecast */}
      {forecast && (
        <div className="weather-result">
          <h3>🌧️ Today's Rain Forecast</h3>

          <p>
            Rain Chance:{" "} {forecast.precipitation_probability_max?.[0] ?? "N/A"}%
          </p>

          <p> Expected Rain: {forecast.rain_sum?.[0] ?? "N/A"} mm </p>

          {forecast.precipitation_probability_max?.[0] == null ? (
            <p>Rain probability is unavailable.</p>
          ) : forecast.precipitation_probability_max[0] >= 50 ? (
            <p>☔ Rain is possible today. Carry an umbrella!</p>
          ) : forecast.precipitation_probability_max[0] > 0 ? (
            <p>🌤️ There is a lower chance of rain today.</p>
          ) : (
            <p>☀️ No rain is forecast for today.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Weather;
