import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle } from "lucide-react";

interface QuestionDisplayProps {
  question: string;
  options: string[];
  correctAnswer?: string;
  selectedAnswer?: string;
  onAnswerSelect: (answer: string) => void;
  showResult: boolean;
  questionNumber: number;
  totalQuestions: number;
}

export default function QuestionDisplay({
  question,
  options,
  correctAnswer,
  selectedAnswer,
  onAnswerSelect,
  showResult,
  questionNumber,
  totalQuestions
}: QuestionDisplayProps) {
  const getButtonVariant = (option: string) => {
    if (!showResult) return "outline";
    if (option === correctAnswer) return "secondary";
    if (option === selectedAnswer && option !== correctAnswer) return "destructive";
    return "outline";
  };

  const getButtonIcon = (option: string) => {
    if (!showResult) return null;
    if (option === correctAnswer) return <CheckCircle className="w-4 h-4" />;
    if (option === selectedAnswer && option !== correctAnswer) return <XCircle className="w-4 h-4" />;
    return null;
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Question Header */}
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-base px-3 py-1">
              Савол {questionNumber}/{totalQuestions}
            </Badge>
          </div>

          {/* Question Text */}
          <h2 className="text-xl font-bold text-center" data-testid="text-question">
            {question}
          </h2>

          {/* Answer Options */}
          <div className="grid grid-cols-1 gap-3 mt-6">
            {options.map((option, index) => (
              <Button
                key={index}
                variant={getButtonVariant(option)}
                size="lg"
                onClick={() => onAnswerSelect(option)}
                disabled={showResult}
                className="h-auto py-4 px-6 text-left justify-start gap-3 text-wrap"
                data-testid={`button-option-${index}`}
              >
                {getButtonIcon(option)}
                <span className="text-base font-medium">{option}</span>
              </Button>
            ))}
          </div>

          {/* Result Message */}
          {showResult && (
            <div className={`text-center p-4 rounded-lg ${
              selectedAnswer === correctAnswer 
                ? 'bg-secondary/20 text-secondary-foreground' 
                : 'bg-destructive/20 text-destructive-foreground'
            }`}>
              <div className="flex items-center justify-center gap-2 text-lg font-bold">
                {selectedAnswer === correctAnswer ? (
                  <>
                    <CheckCircle className="w-6 h-6 text-green-600" data-testid="icon-result-correct" />
                    <span data-testid="text-result-correct">Офарин! Ҷавоб дуруст аст!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-6 h-6 text-red-600" data-testid="icon-result-incorrect" />
                    <span data-testid="text-result-incorrect">Ҷавоби дуруст: {correctAnswer}</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}