import { useState } from "react";
import WorldMapSVG, { continents, type Continent } from "./WorldMapSVG";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type ColorMode = "continents" | "unique" | "plain";

export default function InteractiveMap() {
  const [colorMode, setColorMode] = useState<ColorMode>("continents");
  const [selectedContinent, setSelectedContinent] = useState<string | undefined>();
  const [selectedCountry, setSelectedCountry] = useState<string | undefined>();
  const [hoveredContinent, setHoveredContinent] = useState<string | undefined>();

  const handleContinentClick = (continentId: string) => {
    if (colorMode === "continents") {
      setSelectedContinent(selectedContinent === continentId ? undefined : continentId);
      setSelectedCountry(undefined);
    }
  };

  const handleCountryClick = (countryCode: string) => {
    if (colorMode === "continents") {
      // In continent mode, clicking a country selects the whole continent
      const continent = continents.find(c => c.countries.includes(countryCode));
      if (continent) {
        handleContinentClick(continent.id);
      }
    } else {
      // In other modes, select only the individual country
      setSelectedCountry(selectedCountry === countryCode ? undefined : countryCode);
      setSelectedContinent(undefined);
    }
  };

  const handleContinentHover = (continentId: string | undefined) => {
    setHoveredContinent(continentId);
  };

  const getSelectedInfo = () => {
    if (colorMode === "continents" && selectedContinent) {
      const continent = continents.find(c => c.id === selectedContinent);
      return continent ? `${continent.nameTajik} (${continent.countries.length} кишвар)` : null;
    }
    if (selectedCountry) {
      // You could add country name mapping here if needed
      return `Кишвари интихобшуда: ${selectedCountry}`;
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header with color mode controls */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h1 className="text-2xl font-bold">Нақшаи интерактивии ҷаҳон</h1>
              
              {/* Color Mode Switcher */}
              <div className="flex gap-2">
                <Button
                  variant={colorMode === "continents" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setColorMode("continents")}
                  data-testid="button-mode-continents"
                >
                  Қитъаҳо
                </Button>
                <Button
                  variant={colorMode === "unique" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setColorMode("unique")}
                  data-testid="button-mode-unique"
                >
                  Рангҳои ҷудогона
                </Button>
                <Button
                  variant={colorMode === "plain" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setColorMode("plain")}
                  data-testid="button-mode-plain"
                >
                  Ранги ягона
                </Button>
              </div>
            </div>

            {/* Selection Info */}
            {getSelectedInfo() && (
              <div className="mt-4">
                <Badge variant="secondary" data-testid="badge-selection-info">
                  {getSelectedInfo()}
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Map */}
        <Card>
          <CardContent className="p-6">
            <WorldMapSVG
              selectedContinent={selectedContinent}
              onContinentClick={handleContinentClick}
              hoveredContinent={hoveredContinent}
              onContinentHover={handleContinentHover}
              onCountryClick={handleCountryClick}
              selectedCountry={selectedCountry}
              colorMode={colorMode}
            />
          </CardContent>
        </Card>

        {/* Mode Description */}
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">
              {colorMode === "continents" && (
                <p data-testid="text-mode-description">
                  <strong>Намуди қитъаҳо:</strong> Кишварҳо бо рангҳои қитъаҳои худ нишон дода мешаванд. Барои интихоби тамоми қитъа ба кишвар клик кунед.
                </p>
              )}
              {colorMode === "unique" && (
                <p data-testid="text-mode-description">
                  <strong>Рангҳои ҷудогона:</strong> Ҳар кишвар рангу равшани ҷудогона дорад. Барои интихоб ба кишварҳои алоҳида клик кунед.
                </p>
              )}
              {colorMode === "plain" && (
                <p data-testid="text-mode-description">
                  <strong>Ранги ягона:</strong> Ҳама кишварҳо бо як рангу равшан нишон дода мешаванд. Барои интихоб ба кишварҳои алоҳида клик кунед.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}