const TextAnswer = ({ questionId, value, onAnswer }) => {
  const id = `question-${questionId}-answer`;

  return (
    <p className="text-answer">
      <label htmlFor={id}>Tu respuesta</label>
      <textarea
        id={id}
        name={`question-${questionId}`}
        rows="3"
        value={value}
        onChange={(event) => onAnswer(questionId, event.target.value)}
      />
    </p>
  );
};

export default TextAnswer;
