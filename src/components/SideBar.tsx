import SearchBar, { type City } from "./SearchBar";

export default function SideBar() {
  const onSelectCity = async (city: City) => {
    console.log(`Affichage de la météo pour ${city.name}, ${city.admin1}, ${city.admin2}, ${city.country}`, city);
  }

  return <div className="w-120 bg-sky-700 h-dvh rounded-r-[48px]" style={{cornerShape: "squircle"}}>
    <h1 className="text-white text-3xl px-6 py-4 font-bold">Météo</h1>
    <div className="px-6">
      <SearchBar onSelectCity={onSelectCity}/>
    </div>
  </div>
}