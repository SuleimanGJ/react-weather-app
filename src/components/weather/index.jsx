import { useEffect, useState } from "react";
import Search from "../search/index.jsx";

export default function Weather() {
  const [search, setSearch] = useState("");
  const [geo, setGeo] = useState(null);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchWeatherData(params) {
    console.log(params);
    try {
      setLoading(true);
      setError(null);

      // 1. Get latitude and longitude
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          params,
        )}&count=1&language=en&format=json`,
      );

      if (!geoResponse.ok) {
        throw new Error("Failed to find city");
      }

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found");
      }
      console.log(geoData.results[0]);
      setGeo(geoData.results[0]);

      const latitude = geoData.results[0].latitude;
      const longitude = geoData.results[0].longitude;

      // 2. Use latitude and longitude to get weather
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?` +
          `latitude=${latitude}` +
          `&longitude=${longitude}` +
          `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,weather_code` +
          `&hourly=temperature_2m,weather_code` +
          `&daily=temperature_2m_max,temperature_2m_min,weather_code` +
          `&timezone=auto`,
      );

       if (!weatherResponse.ok) {
         throw new Error("Failed to fetch weather");
       }

      const result = await weatherResponse.json();
      setWeather(result);
    } catch (error) {
      console.log(error.message);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWeatherData("Berlin");
  }, []);

  const handleSearch = () => {
    if (!search.trim()) return;
    fetchWeatherData(search);
  };

  {
    loading && <p>Loading...</p>;
  }
  {
    error && <p>{error}</p>;
  }

  return (
    <div>
      <div>
        <h1>Weather Now</h1>
      </div>
      <div>
        <h1>How's the sky looking today</h1>
        <Search
          search={search}
          setSearch={setSearch}
          handleSearch={handleSearch}
        />
        <div>
          <div>
            <h2>
              {geo?.name}, <span>{geo?.country}</span>
            </h2>
            <p>{weather?.current?.temperature_2m}°C</p>
          </div>
          <div>
            {/* later i will craete component  */}
            <p>
              Feels like:
              {weather?.current?.apparent_temperature}°C
            </p>

            <p>
              Humidity:
              {weather?.current?.relative_humidity_2m}%
            </p>

            <p>
              Wind:
              {weather?.current?.wind_speed_10m} km/h
            </p>
            <p>
              Percipitation:
              {weather?.utc_offset_seconds} mm
            </p>
          </div>
          <div>
            <h1>Daily Forecast</h1>
            <div>
              {/* later i will craete component  */}
              {/* <div>
                <h2>{daily?.day}</h2>
                <p>{daily?.temp}°</p>
                <p>{daily?.feels_like}°</p>
                <p>{daily?.icon}°</p>
              </div> */}
            </div>
          </div>
        </div>
        <div>
          <h1>Hourly Forecast</h1>
          <div>
            {/* later i will craete component  */}
            {/* <div>
              <h2>{weather?.hourly?.day}</h2>
              <p>{weather?.hourly?.icon}°</p>
              <div>
              <p>{weather?.hourly?.feels_like}°</p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}
