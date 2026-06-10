import { useEffect, useState } from "react";
import type { City } from "./SearchBar";
import { GetWeatherForLocation, type WeatherData } from "../lib";

export default function WeatherData({city}: {city: City}) {
  const [weatherData, setWeatherData] = useState<WeatherData | null>();

  useEffect(() => {
    GetWeatherForLocation(city.latitude, city.longitude).then(data => {
      setWeatherData(data);
    })
  }, [city]);

  return <div className="flex justify-center w-full mt-24">
    <div className="text-center text-white flex flex-col">
      <p className="text-xl">{city.name}</p>
      {weatherData ? <p className="text-5xl font-black text-white font-grotesk">{weatherData.current.temperature_2m}°C</p> : <div className="h-12 w-12 bg-gray-300/80 animate-pulse rounded-lg self-center"></div>}
      <p className="text-lg">Nuageux</p>
    </div>
  </div>
}