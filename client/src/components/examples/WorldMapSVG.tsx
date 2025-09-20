import { useState } from "react";
import WorldMapSVG from "../WorldMapSVG";

export default function WorldMapSVGExample() {
  const [selectedContinent, setSelectedContinent] = useState<string>();
  const [hoveredContinent, setHoveredContinent] = useState<string>();

  const handleContinentClick = (continentId: string) => {
    console.log('Continent clicked:', continentId);
    setSelectedContinent(continentId === selectedContinent ? undefined : continentId);
  };

  return (
    <div className="w-full h-96">
      <WorldMapSVG 
        selectedContinent={selectedContinent}
        onContinentClick={handleContinentClick}
        hoveredContinent={hoveredContinent}
        onContinentHover={setHoveredContinent}
      />
    </div>
  );
}