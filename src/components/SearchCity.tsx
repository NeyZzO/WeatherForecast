import { useRef } from "react";
import type { City } from "./SearchBar";

export default function SearchCity({
  name,
  admin1,
  admin2,
  admin3,
  country,
  country_code,
  onClick,
}: Omit<City, "latitude" | "longitude" | "timezone"> & {onClick: () => void }) {
  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;

    const rect = itemRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    itemRef.current.style.setProperty("--mouse-x", `${x}px`);
    itemRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={itemRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className="relative overflow-hidden px-4 py-2 cursor-pointer w-full border-b border-[rgba(255,255,255,0.08)] group transition-all duration-300 hover:bg-white/[0.02]"
    >
      {/* Le calque du Glow mis à jour en Blanc / SkyBlue */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(150px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(255, 255, 255, 0.2) 0%, rgba(56, 189, 248, 0.25) 20%, transparent 100%)`,
        }}
      />

      {/* Le contenu */}
      <div className="relative z-10">
        <div className="flex gap-2 items-center">
          <img
            src={`https://raw.githubusercontent.com/lipis/flag-icons/refs/heads/main/flags/4x3/${country_code.toLowerCase()}.svg`}
            width={16}
            alt={`Drapeau ${country}`}
          />
          {/* Le texte passe maintenant en bleu ciel au survol */}
          <h2 className="text-slate-200 font-medium transition-colors duration-300 group-hover:text-sky-300">
            {name}, {country}
          </h2>
        </div>
        <p className="text-sm text-gray-300/70 mt-0.5">
          {admin1}, {admin2}, {admin3}
        </p>
      </div>
    </div>
  );
}