import { FaMagnifyingGlass } from "react-icons/fa6";
import "./SearchBar.scss";
import { useEffect, useState } from "react";
import axios from "axios";
import SearchCity from "./SearchCity";

export type City = {
  id: string;
  name: string;
  country: string;
  country_code: string;
  postcodes: string[];
  timezone: string;
  admin1: string;
  admin2: string;
  admin3: string;
  latitude: number;
  longitude: number;
};

export default function SearchBar({onSelectCity}: {onSelectCity: (city: City) => void}) {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [searchedCities, setSearchedCities] = useState<City[]>([]);

  const selectCity = (city: City) => {
    setSearchTerm('');
    setSearchedCities([]);
    onSelectCity(city);
  }

  // Debounce (on économise les appels API !!)
  useEffect(() => {
    if (searchTerm.trim() == "") {
      return;
    };

    const delta = setTimeout(async () => {
      const res = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${searchTerm}&count=5&language=fr&format=json`,
      );
      // On récupère seulement les infos dont on a besoin
      const usefulData = res.data.results.map(
        ({
          id,
          name,
          country,
          country_code,
          postcodes,
          admin1,
          admin2,
          admin3,
          timezone,
          latitude,
          longitude,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        }: any) => ({
          name,
          id,
          country,
          country_code,
          postcodes,
          admin1,
          admin2,
          admin3,
          timezone,
          latitude,
          longitude,
        }),
      );

      setSearchedCities(usefulData);
    }, 450);

    return () => clearTimeout(delta);
  }, [searchTerm]);

  return (
    <div className="w-full flex flex-col items-center justify-center gap-2">
      <div className="w-full flex items-center justify-center search-bar glass-card">
        <input
          type="text"
          id="search-input"
          name="search-place"
          autoComplete="off"
          placeholder="Entrez une ville..."
          className="w-full px-4 py-2 outline-none rounded-l-md focus:outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FaMagnifyingGlass className="text-gray-300 p-2 rounded-r-md" size={32} />
      </div>

      {/* Liste des résultats de la recherche */}
      <div className={`glass-card w-full min-h-20 max-h-120 overflow-y-auto flex flex-col ${searchTerm.trim() == "" ? "hidden" : ""} ${searchedCities.length == 0 && "justify-center text-center"}`}>
        {searchedCities.length == 0 && <p className="italic text-gray-300/60">Aucun résultat</p>}
        {searchedCities.length >= 0 && searchedCities.map(city => (
          <SearchCity {...city} key={city.id} onClick={() => selectCity(city)}/>
        ))}
      </div>
    </div>
  );
}
