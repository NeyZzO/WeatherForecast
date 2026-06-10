import { fetchWeatherApi } from "openmeteo";
import type { WeatherData } from "./index";

/**
 * Récupère les données météorologiques depuis l'API Open-Meteo.
 * 
 * @param {number} latitude - La latitude géographique du lieu.
 * @param {number} longitude - La longitude géographique du lieu.
 * @returns {Promise<WeatherData>} Une promesse résolvant vers les informations météorologiques actuelles et horaires.
 */
export async function fetchOpenMeteoWeather(latitude: number, longitude: number): Promise<WeatherData> {
    const params = {
      latitude: latitude,
      longitude: longitude,
      hourly: ["temperature_2m", "rain", "showers"],
      current: ["temperature_2m", "relative_humidity_2m", "rain", "showers", "snowfall", "precipitation", "wind_speed_10m", "wind_direction_10m"],
      timezone: "auto",
    };
    
    const url = "https://api.open-meteo.com/v1/forecast";
    const responses = await fetchWeatherApi(url, params);
    
    const response = responses[0];
    
    const utcOffsetSeconds = response.utcOffsetSeconds();
    
    const current = response.current()!;
    const hourly = response.hourly()!;
    
    const weatherData: WeatherData = {
      current: {
        time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
        temperature_2m: +current.variables(0)!.value().toFixed(1),
        relative_humidity_2m: current.variables(1)!.value(),
        rain: current.variables(2)!.value(),
        showers: current.variables(3)!.value(),
        snowfall: current.variables(4)!.value(),
        precipitation: current.variables(5)!.value(),
        wind_speed_10m: current.variables(6)!.value(),
        wind_direction_10m: current.variables(7)!.value(),
      },
      hourly: {
        time: Array.from(
          { length: (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval() }, 
          (_ , i) => new Date((Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000)
        ),
        temperature_2m: hourly.variables(0)!.valuesArray()!,
        rain: hourly.variables(1)!.valuesArray()!,
        showers: hourly.variables(2)!.valuesArray()!,
      },
    };

    return weatherData;
}
