export default function QuizQuestionEditor({ index, question, onChange, onRemove }) {
  const updateOption = (optionIndex, value) => {
    const nextOptions = [...question.options];
    nextOptions[optionIndex] = value;
    onChange({ ...question, options: nextOptions });
  };

  return (
    <article className="quiz-card">
      <div className="quiz-card-head">
        <h3>Question {index + 1}</h3>
        <button type="button" className="quiz-link-btn" onClick={onRemove}>
          Remove
        </button>
      </div>

      <input
        className="teacher-input"
        placeholder="Question text"
        value={question.question}
        onChange={(event) => onChange({ ...question, question: event.target.value })}
      />

      <div className="quiz-options-grid">
        {question.options.map((option, optionIndex) => (
          <input
            key={`${index}-${optionIndex}`}
            className="teacher-input"
            placeholder={`Option ${optionIndex + 1}`}
            value={option}
            onChange={(event) => updateOption(optionIndex, event.target.value)}
          />
        ))}
      </div>

      <label className="field-label">
        Correct Answer
        <select
          className="teacher-input"
          value={question.correctAnswer}
          onChange={(event) => onChange({ ...question, correctAnswer: Number(event.target.value) })}
        >
          <option value={0}>Option 1</option>
          <option value={1}>Option 2</option>
          <option value={2}>Option 3</option>
          <option value={3}>Option 4</option>
        </select>
      </label>
    </article>
  );
}
