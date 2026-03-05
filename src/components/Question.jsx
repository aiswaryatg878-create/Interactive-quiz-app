function Question({ data, handleAnswer }) {

  return (
    <div>

      <h4 className="mb-4">{data.question}</h4>

      {data.options.map((option, index) => (
        <button
          key={index}
          className="option-btn btn"
          onClick={() => handleAnswer(option)}
        >
          {option}
        </button>
      ))}

    </div>
  );
}

export default Question;