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
      <WeatherData city={selectedCity} />
    </div>
  )
}

export default App;
