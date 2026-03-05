function Result({ score, total, restart }) {

  return (
    <div className="text-center">

      <h2 className="mb-3">Quiz Completed 🎉</h2>

      <h3>Your Score: {score} / {total}</h3>

      <button
        className="btn btn-success mt-3"
        onClick={restart}
      >
        Restart Quiz
      </button>

    </div>
  );
}

export default Result;