import { useState } from "react";
import questions from "../data/questions";
import Question from "./Question";
import Result from "./Result";
import './Quiz.css'


function Quiz() {

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {

    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    const next = current + 1;

    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setShowResult(false);
  };

  return (

    <div className="container mt-5">

  <div className="quiz-card text-center">

    <h2 className="quiz-title"> Interactive Quiz App</h2>

    {showResult ? (
      <Result score={score} total={questions.length} restart={restartQuiz}/>
    ) : (
      <Question
        data={questions[current]}
        handleAnswer={handleAnswer}
      />
    )}

  </div>

</div>

  );
}

export default Quiz;