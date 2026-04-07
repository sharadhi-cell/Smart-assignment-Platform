export default function QuizQuestionAttempt({ index, question, selectedAnswer, onSelect }) {
  return (
    <article className="quiz-card">
      <h3>Q{index + 1}. {question.question}</h3>

      <div className="quiz-options-list">
        {question.options.map((option, optionIndex) => {
          const selected = selectedAnswer === optionIndex;

          return (
            <button
              type="button"
              key={`${index}-option-${optionIndex}`}
              className={`quiz-option-btn ${selected ? "is-selected" : ""}`}
              onClick={() => onSelect(optionIndex)}
            >
              <span>{String.fromCharCode(65 + optionIndex)}.</span> {option}
            </button>
          );
        })}
      </div>
    </article>
  );
}
