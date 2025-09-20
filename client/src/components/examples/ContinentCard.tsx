import { useState } from "react";
import ContinentCard from "../ContinentCard";

export default function ContinentCardExample() {
  const [selectedContinent, setSelectedContinent] = useState<string>();

  const continents = [
    {
      id: "africa",
      name: "Africa", 
      nameTajik: "Африқо",
      color: "#10B981"
    },
    {
      id: "asia",
      name: "Asia",
      nameTajik: "Осиё", 
      color: "#F59E0B"
    }
  ];

  const handleClick = (continentId: string) => {
    console.log('Continent card clicked:', continentId);
    setSelectedContinent(continentId);
  };

  const handleLearnMore = (continentId: string) => {
    console.log('Learn more clicked for:', continentId);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
      {continents.map(continent => (
        <ContinentCard
          key={continent.id}
          continent={continent}
          isSelected={selectedContinent === continent.id}
          onClick={() => handleClick(continent.id)}
          onLearnMore={() => handleLearnMore(continent.id)}
        />
      ))}
    </div>
  );
}