const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const id = `question-${questionId}-${option.value}`;

  return (
    <p className="choice-option">
      <input
        id={id}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        checked={checked}
        onChange={() => onAnswer(questionId, option.value)}
      />
      <label htmlFor={id}>{option.label}</label>
    </p>
  );
};

export default ChoiceOption;
