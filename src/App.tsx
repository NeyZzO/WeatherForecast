import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import SearchBar, { type City } from './components/SearchBar'

function App() {
  const onSelectCity = async (city: City) => {
    console.log(`Affichage de la météo pour ${city.name}, ${city.admin1}, ${city.admin2}, ${city.country}`, city);
  }
  return (
    <>
      <SearchBar onSelectCity={onSelectCity}/>
    </>
  )
}

export default App
