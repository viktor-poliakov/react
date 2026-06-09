import cls from "./QuestionCard.module.css";
import { Button } from "../Button";

export function QuestionCard(props) {
  return (
    <div className={cls.card}>
      <div className={cls.cardLabels}>
        <div>Level: 1</div>
        <div>Not Completed</div>
      </div>

      <h5 className={cls.cardTitle}>Что такое JSX?</h5>

      <div className={cls.cardAnswers}>
        <label>short answer:</label>
        <p className={cls.cardAnswer}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, quibusdam.</p>
      </div>

      <Button onClick={() => {}}>View</Button>
    </div>
  );
}
