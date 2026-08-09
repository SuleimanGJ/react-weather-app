import { useEffect, useState } from "react";
import Search from "../search/index.jsx";
import CurrentWeather from "../CurrentWeather/index.jsx";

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
      console.log(result)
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
      <h1>How's the sky looking today</h1>
      <Search
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "15px",
          margin: "20px auto",
          maxWidth: 1200,
        }}
      >
        <div>
          <div>
            <CurrentWeather
              geo={geo}
              current={weather.current}
              current_units={weather.current_units}
            />
          </div>
          <>
              <h1>Daily Forecast</h1>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              {weather?.daily?.time?.map((date, index) => {
                const day = new Date(date).toLocaleDateString("en-US", {
                  weekday: "short",
                });

                return (
                  <div key={date}>
                    <h3>{day}</h3>

                    <div>
                      <p>{weather.daily.temperature_2m_max[index]}°</p>
                      <p>{weather.daily.temperature_2m_min[index]}°</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        </div>
        <div>
          <h1>Hourly Forecast</h1>
          {weather?.hourly?.time.slice(0, 8).map((time, index) => {
            console.log(time);
            const timeHr = new Date(time).toLocaleTimeString("en-US", {
              hour: "numeric",
            });
            console.log(timeHr);
            return (
              <div key={time} style={{ display: "flex", justifyContent: "space-between", maxWidth: 200 }}>
                <p>{timeHr}</p>
                <p>{weather.hourly.temperature_2m[index]}°</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
