import cls from "./QuestionPage.module.css";
import { Bage } from "../../components/Badge";
import { Button } from "../../components/Button";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useId, useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { API_URL } from "../../constants";
import { Loader, SmallLoader } from "../../components/Loader";
import { useAuth } from "../../hooks/useAuth";

export function QuestionPage() {
  const navigate = useNavigate();
  const params = useParams();
  const checkboxId = useId();
  const { isAuth } = useAuth();

  const [card, setCard] = useState(null);
  const [isChecked, setIsChecked] = useState(true);

  const levelVariant = new Map([
    [1, "primary"],
    [2, "warning"],
    [3, "alert"],
  ]);

  const completedVariant = new Map([
    [true, "success"],
    [false, "primary"],
  ]);

  const [fetchCard, isLoading] = useFetch(async () => {
    const response = await fetch(`${API_URL}/react/${params.id}`);

    if (!response.ok) {
      throw new Error(`Request error: ${response.statusText}`);
    }

    const cardData = await response.json();
    setCard(cardData);
  });

  const [updateCard, isLoadingUpdateCard] = useFetch(async (isChecked) => {
    const response = await fetch(`${API_URL}/react/${params.id}`, {
      method: "PATCH",
      body: JSON.stringify({ completed: isChecked }),
    });

    if (!response.ok) {
      throw new Error(`Request error: ${response.statusText}`);
    }

    const cardData = await response.json();
    setCard(cardData);
  });

  const onCheckboxChangeHandler = (e) => {
    setIsChecked(e.target.checked);
    updateCard(e.target.checked);
  };

  useEffect(() => {
    fetchCard();
  }, []);

  useEffect(() => {
    if (card) {
      setIsChecked(card.completed);
    }
  }, [card]);

  return (
    <>
      {isLoading && <Loader />}

      {!!card && (
        <div className={cls.container}>
          <div className={cls.cardLabels}>
            <Bage variant={levelVariant.get(card.level)}>Level: {card.level}</Bage>
            <Bage variant={completedVariant.get(card.completed)}>{card.completed ? "Completed" : "Not completed"}</Bage>

            {card?.editDate && <p className={cls.editDate}>Edited: {card.editDate}</p>}
          </div>

          <h5 className={cls.cardTitle}>{card.question}</h5>
          <p className={cls.cardDescription}>{card.description}</p>

          <div className={cls.cardAnswers}>
            <label>short answer:</label>
            <p className={cls.cardAnswer}>{card.answer}</p>
          </div>

          <ul className={cls.cardLinks}>
            Resources:
            {card.resources.map((link, ind) => {
              return (
                <li key={ind}>
                  <a href={link.trim()} target="_blank" rel="noreferrer">
                    {link.trim()}
                  </a>
                </li>
              );
            })}
          </ul>

          <label htmlFor={checkboxId} className={cls.cardCheckbox}>
            <input
              type="checkbox"
              id={checkboxId}
              className={cls.checkbox}
              checked={isChecked}
              onChange={onCheckboxChangeHandler}
              disabled={isLoadingUpdateCard}
            />
            <span>mark question as completed</span>

            {isLoadingUpdateCard && <SmallLoader />}
          </label>

          {isAuth && (
            <Button isDisabled={isLoadingUpdateCard} onClick={() => navigate(`/edit-question/${card.id}`)}>
              Edit
            </Button>
          )}

          <Button isDisabled={isLoadingUpdateCard} onClick={() => navigate("/")}>
            Back
          </Button>
        </div>
      )}
    </>
  );
}
