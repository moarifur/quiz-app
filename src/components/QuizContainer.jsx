import QuestionCard from "./QuestionCard";
import ResultModal from "./ResultModal";
import { useQuiz } from "../hooks/useQuiz";
import { generatePDF } from "../utils/generatePDF";

const QuizContainer = () => {
    const {
        questions,
        currentIndex,
        answers,
        handleAnswer,
        nextQuestion,
        showResult,
        setShowResult
    } = useQuiz();

    const currentQuestion = questions[currentIndex];

    const handleConfirm = () => {
        generatePDF(questions, answers);
        setShowResult(false);
    };

    return (
        <div className="max-w-2xl mx-auto mt-10">

            {/* Total Questions */}
            <div className="mb-4 font-bold">
                Question {currentIndex + 1} / {questions.length}
            </div>

            <QuestionCard
                question={currentQuestion.question}
                options={currentQuestion.options}
                onAnswer={handleAnswer}
                selectedAnswer={answers[currentIndex]}
            />

            {/* Next Button */}
            <button
                onClick={nextQuestion}
                className="mt-4 bg-green-500 text-white px-4 py-2 rounded"
            >
                Next
            </button>

            {showResult && (
                <ResultModal onConfirm={handleConfirm} />
            )}

        </div>
    );
};

export default QuizContainer;