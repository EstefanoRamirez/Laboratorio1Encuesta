const TextAnswer = ({ questionId }) => {
  const id = `question-${questionId}-answer`;

  return (
    <p className="text-answer">
      <label htmlFor={id}>Tu respuesta</label>
      <textarea id={id} name={`question-${questionId}`} rows="3" />
    </p>
  );
};

export default TextAnswer;
