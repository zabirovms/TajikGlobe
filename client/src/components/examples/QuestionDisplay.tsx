import { useState } from "react";
import QuestionDisplay from "../QuestionDisplay";

export default function QuestionDisplayExample() {
  const [selectedAnswer, setSelectedAnswer] = useState<string>();
  const [showResult, setShowResult] = useState(false);

  const handleAnswerSelect = (answer: string) => {
    console.log('Answer selected:', answer);
    setSelectedAnswer(answer);
    setShowResult(true);
    
    // Reset after 3 seconds for demo
    setTimeout(() => {
      setShowResult(false);
      setSelectedAnswer(undefined);
    }, 3000);
  };

  return (
    <div className="w-full flex justify-center">
      <QuestionDisplay
        question="Кадом қитъа дар Африқо ҷойгир аст?"
        options={["Осиё", "Африқо", "Аврупо", "Амрикои Шимолӣ"]}
        correctAnswer="Африқо"
        selectedAnswer={selectedAnswer}
        onAnswerSelect={handleAnswerSelect}
        showResult={showResult}
        questionNumber={1}
        totalQuestions={5}
      />
    </div>
  );
}