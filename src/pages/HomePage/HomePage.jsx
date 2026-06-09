import { QuestionCard } from "../../components/QuestionCard";
import { API_URL } from "../../constants";
import { useState, useEffect } from "react";

export function HomePage(props) {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const getQuestions = async () => {
      try {
        const response = await fetch(API_URL);
        const questions = await response.json();

        setQuestions(questions);
      } catch (err) {
        console.log(err);
      }
    };

    getQuestions();
  }, []);

  return (
    <>
      {questions.map((card, index) => {
        return <QuestionCard card={card} key={index} />;
      })}
    </>
  );
}
