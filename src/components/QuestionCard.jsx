const QuestionCard = ({
                          question,
                          options,
                          onAnswer,
                          selectedAnswer
                      }) => {
    return (
        <div className="bg-white shadow-lg p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-4">
                {question}
            </h2>

            <div className="space-y-2">
                {options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => onAnswer(option)}
                        className={`block w-full p-3 border rounded
            ${
                            selectedAnswer === option
                                ? "bg-blue-500 text-white"
                                : "bg-gray-100"
                        }`}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default QuestionCard;