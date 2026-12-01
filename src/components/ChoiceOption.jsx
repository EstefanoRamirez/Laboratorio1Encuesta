const ChoiceOption = ({ questionId, option }) => {
  const id = `question-${questionId}-${option.value}`;

  return (
    <p className="choice-option">
      <input
        id={id}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
      />
      <label htmlFor={id}>{option.label}</label>
    </p>
  );
};

export default ChoiceOption;
