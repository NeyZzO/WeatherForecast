import {useState} from "react";
import SideBar from './components/SideBar'
import './App.css'
import type { City } from "./components/SearchBar";
import WeatherData from "./components/WeatherData";

function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>();

  return (
    <div className='flex'>
      <SideBar selectedCity={selectedCity} setSelectedCity={setSelectedCity} />
      {selectedCity && <WeatherData city={selectedCity} />}
      {!selectedCity && <div className="flex justify-center items-center w-full h-screen">
        <p className="text-2xl text-gray-300/60">Veuillez sélectionner une ville pour afficher les données météorologiques.</p>
      </div>}
    </div>
  )
}

export default App;
