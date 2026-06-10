import SearchBar, { type City } from "./SearchBar";

export default function SideBar({ selectedCity, setSelectedCity }: { selectedCity?: City | null; setSelectedCity: (city: City) => void }) {
  const onSelectCity = async (city: City) => {
    setSelectedCity(city);
  }

  return <div className="w-120 h-dvh rounded-r-[48px] sidebar" style={{cornerShape: "squircle"}}>
    <h1 className="text-white text-3xl px-6 py-4 font-bold">Météo</h1>
    <div className="px-6">
      <SearchBar onSelectCity={onSelectCity}/>
    </div>
  </div>
}