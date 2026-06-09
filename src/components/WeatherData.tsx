import { useState } from "react";
import type { City } from "./SearchBar";
import { type WeatherData } from "../lib";

export default function WeatherData({city}: {city?: City | null}) {
  const [weatherData, setWeatherData] = useState<WeatherData | null>();

  return <div className="flex justify-center w-full mt-24">
    <div className="text-center text-white">
      <p className="text-xl">{city && city.name || "chargement..."}</p>
      <p className="text-5xl font-black text-white font-grotesk">20.0°C</p>
      <p className="text-lg">Nuageux</p>
    </div>
  </div>
}