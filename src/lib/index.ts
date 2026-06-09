

import { fetchOpenMeteoWeather } from './open-meteo';
import { fetchMeteoFranceWeather } from './meteo-france';

/**
 * Interface unifiée pour les données météorologiques.
 */
export interface WeatherData {
  current: {
    time: Date;
    temperature_2m: number;
    relative_humidity_2m: number;
    rain: number;
    showers: number;
    snowfall: number;
    precipitation: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
  };
  hourly: {
    time: Date[];
    temperature_2m: Float32Array | number[];
    rain: Float32Array | number[];
    showers: Float32Array | number[];
  };
}

/**
 * Récupère les données météorologiques pour une position donnée.
 * Utilise l'API Météo France si le pays est la France, sinon utilise Open-Meteo.
 * 
 * @param {string} country_code - Le code du pays ISO (ex: 'FR', 'US', 'BE').
 * @param {number} latitude - La latitude des coordonnées GPS.
 * @param {number} longitude - La longitude des coordonnées GPS.
 * @returns {Promise<WeatherData>} Une promesse qui résout vers les données météo unifiées.
 */
export async function GetWeatherForLocation(country_code: string, latitude: number, longitude: number): Promise<WeatherData> {
    if (country_code.toUpperCase() === 'FR') {
        return fetchMeteoFranceWeather(latitude, longitude);
    }
    return fetchOpenMeteoWeather(latitude, longitude);
}
