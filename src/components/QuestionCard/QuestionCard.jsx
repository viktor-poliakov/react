import { Button } from "../Button";
import { useNavigate } from "react-router-dom";
import { Bage } from "../Badge";
import cls from "./QuestionCard.module.css";

export function QuestionCard({ card }) {
  const navigate = useNavigate();
  const levelVariant = new Map([
    [1, "primary"],
    [2, "warning"],
    [3, "alert"],
  ]);

  const completedVariant = new Map([
    [true, "success"],
    [false, "primary"],
  ]);

  return (
    <div className={cls.card}>
      <div className={cls.cardLabels}>
        <Bage variant={levelVariant.get(card.level)}>Level: {card.level}</Bage>
        <Bage variant={completedVariant.get(card.completed)}>{card.completed ? "Completed" : "Not completed"}</Bage>
      </div>

      <h5 className={cls.cardTitle}>{card.question}</h5>

      <div className={cls.cardAnswers}>
        <label>short answer:</label>
        <p className={cls.cardAnswer}>{card.answer}</p>
      </div>

      <Button onClick={() => navigate(`/question/${card.id}`)}>View</Button>
    </div>
  );
}
