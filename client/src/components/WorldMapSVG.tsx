import { useState } from "react";

interface Continent {
  id: string;
  name: string;
  nameTajik: string;
  color: string;
  path: string;
  labelPosition: { x: number; y: number };
}

const continents: Continent[] = [
  {
    id: "africa",
    name: "Africa",
    nameTajik: "Африқо",
    color: "#10B981", // emerald-500
    path: "M340 200 L440 210 L450 280 L420 350 L380 360 L350 340 L340 300 L330 250 Z",
    labelPosition: { x: 390, y: 280 }
  },
  {
    id: "asia",
    name: "Asia",
    nameTajik: "Осиё",
    color: "#F59E0B", // amber-500
    path: "M450 180 L600 160 L650 200 L620 260 L580 270 L520 250 L480 220 Z",
    labelPosition: { x: 550, y: 220 }
  },
  {
    id: "europe",
    name: "Europe", 
    nameTajik: "Аврупо",
    color: "#8B5CF6", // violet-500
    path: "M380 160 L460 150 L480 190 L450 200 L420 180 L400 170 Z",
    labelPosition: { x: 430, y: 175 }
  },
  {
    id: "north-america",
    name: "North America",
    nameTajik: "Амрикои Шимолӣ",
    color: "#EF4444", // red-500
    path: "M120 140 L250 120 L280 180 L260 240 L200 260 L150 240 L100 190 Z",
    labelPosition: { x: 190, y: 200 }
  },
  {
    id: "south-america", 
    name: "South America",
    nameTajik: "Амрикои Ҷанубӣ",
    color: "#06B6D4", // cyan-500
    path: "M200 260 L280 270 L290 350 L270 420 L240 430 L220 400 L180 350 Z",
    labelPosition: { x: 240, y: 340 }
  },
  {
    id: "australia",
    name: "Australia & Oceania",
    nameTajik: "Австралия ва Уқёнусия",
    color: "#F97316", // orange-500
    path: "M580 340 L650 330 L680 360 L660 390 L620 400 L580 380 Z",
    labelPosition: { x: 630, y: 365 }
  },
  {
    id: "antarctica",
    name: "Antarctica",
    nameTajik: "Антарктида",
    color: "#64748B", // slate-500
    path: "M150 450 L650 460 L640 490 L160 480 Z",
    labelPosition: { x: 400, y: 470 }
  }
];

interface WorldMapSVGProps {
  selectedContinent?: string;
  onContinentClick: (continentId: string) => void;
  hoveredContinent?: string;
  onContinentHover: (continentId: string | undefined) => void;
}

export default function WorldMapSVG({ 
  selectedContinent, 
  onContinentClick, 
  hoveredContinent,
  onContinentHover 
}: WorldMapSVGProps) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-blue-100 to-blue-200 dark:from-blue-900/20 dark:to-blue-800/20 rounded-2xl overflow-hidden">
      <svg
        viewBox="0 0 800 500"
        className="w-full h-full max-w-4xl max-h-96"
        style={{ filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))' }}
      >
        {/* Ocean background */}
        <rect width="800" height="500" fill="currentColor" className="text-blue-300 dark:text-blue-800/50" />
        
        {/* Grid lines for visual interest */}
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-blue-200/50 dark:text-blue-700/30"/>
          </pattern>
        </defs>
        <rect width="800" height="500" fill="url(#grid)" />

        {/* Continents */}
        {continents.map((continent) => {
          const isSelected = selectedContinent === continent.id;
          const isHovered = hoveredContinent === continent.id;
          
          return (
            <g key={continent.id}>
              {/* Continent shape */}
              <path
                d={continent.path}
                fill={continent.color}
                stroke="#ffffff"
                strokeWidth="3"
                className={`cursor-pointer transition-all duration-200 ${
                  isSelected ? 'brightness-110 scale-105' : 
                  isHovered ? 'brightness-105' : ''
                }`}
                data-continent={continent.id}
                data-testid={`continent-${continent.id}`}
                onClick={() => onContinentClick(continent.id)}
                onMouseEnter={() => onContinentHover(continent.id)}
                onMouseLeave={() => onContinentHover(undefined)}
                style={{
                  transformOrigin: `${continent.labelPosition.x}px ${continent.labelPosition.y}px`,
                  filter: isSelected ? 'brightness(1.1) drop-shadow(0 0 10px rgba(0,0,0,0.3))' : 
                          isHovered ? 'brightness(1.05)' : 'none'
                }}
              />
              
              {/* Continent label */}
              <text
                x={continent.labelPosition.x}
                y={continent.labelPosition.y}
                textAnchor="middle"
                className="fill-white font-bold text-sm pointer-events-none"
                style={{ 
                  textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                  fontSize: '14px'
                }}
              >
                {continent.nameTajik}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export { continents };
export type { Continent };