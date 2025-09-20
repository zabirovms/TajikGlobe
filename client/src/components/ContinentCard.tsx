import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Info } from "lucide-react";

interface ContinentCardProps {
  continent: {
    id: string;
    name: string;
    nameTajik: string;
    color: string;
  };
  isSelected: boolean;
  onClick: () => void;
  onLearnMore: () => void;
}

export default function ContinentCard({ 
  continent, 
  isSelected, 
  onClick, 
  onLearnMore 
}: ContinentCardProps) {
  return (
    <Card 
      className={`hover-elevate cursor-pointer transition-all duration-200 ${
        isSelected ? 'ring-2 ring-primary border-primary' : ''
      }`}
      onClick={onClick}
      data-testid={`card-continent-${continent.id}`}
    >
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Color indicator and name */}
          <div className="flex items-center gap-3">
            <div 
              className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
              style={{ backgroundColor: continent.color }}
            />
            <div>
              <h3 className="font-bold text-lg" data-testid={`text-continent-name-${continent.id}`}>
                {continent.nameTajik}
              </h3>
              <p className="text-sm text-muted-foreground">{continent.name}</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 pt-2">
            <Button 
              size="sm" 
              className="flex-1 gap-2"
              data-testid={`button-play-${continent.id}`}
            >
              <Play className="w-4 h-4" />
              Бозӣ
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onLearnMore();
              }}
              data-testid={`button-learn-${continent.id}`}
            >
              <Info className="w-4 h-4" />
            </Button>
          </div>

          {/* Selection indicator */}
          {isSelected && (
            <Badge variant="default" className="w-full justify-center">
              Интихоб шуд
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}