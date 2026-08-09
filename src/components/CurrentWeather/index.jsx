

export default function CurrentWeather({geo, current, current_units }) {
// console.log(current)
// console.log(current_units)
const { apparent_temperature, relative_humidity_2m,wind_speed_10m, precipitation } = current;
  return (
    <>
      <div style={{ display: "flex" }}>
        <h2>
          {geo?.name}, {geo?.country}
        </h2>
        <p>{current?.temperature_2m} {current_units?.temperature_2m}</p>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <p>Feels like</p>
          <h1>
            {apparent_temperature} {current_units?.apparent_temperature}
          </h1>
        </div>
        <div>
          <p>Humidity</p>
          <h1>
            {relative_humidity_2m} {current_units?.relative_humidity_2m}
          </h1>
        </div>
        <div>
          <p>Wind</p>
          <h1>{wind_speed_10m} {current_units?.wind_speed_10m}</h1>
        </div>
        <div>
          <p>Precipitation</p>
          <h1>{precipitation} {current_units?.precipitation}</h1>
        </div>
      </div>
    </>
  );
}
