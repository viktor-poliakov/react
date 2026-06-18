import { useState, useEffect, useMemo, useRef } from "react";
import { QuestionCardList } from "../../components/QuestionCardList";
import { Loader } from "../../components/Loader";
import { useFetch } from "../../hooks/useFetch";
import { API_URL } from "../../constants";
import cls from "./HomePage.module.css";
import { SearchInput } from "../../components/SearchInput";
import { Button } from "../../components/Button";

export function HomePage() {
  const [questions, setQuestions] = useState(null);
  const [searchValue, setSearchValue] = useState("");
  const [sortSelectValue, setSortSelectValue] = useState("");
  const [countSelectValue, setCountSelectValue] = useState(10);
  const [searchParams, setSearchParams] = useState(`?_page=1&_per_page=${countSelectValue}`);

  const controlsContainerRef = useRef();

  const [getQuestions, isLoading, error] = useFetch(async (url) => {
    const response = await fetch(`${API_URL}/${url}`);

    if (!response.ok) {
      setQuestions([]);
      throw new Error(`Request failed with status ${response.status}`);
    }

    const questions = await response.json();
    setQuestions(questions);
  });

  useEffect(() => {
    getQuestions(`react${searchParams}`);
  }, [searchParams]);

  const onSearchChangeHandler = (e) => {
    setSearchValue(e.target.value);
  };

  const onSortSelectChangeHandler = (e) => {
    setSortSelectValue(e.target.value);

    setSearchParams(`?_page=1&_per_page=${countSelectValue}&${e.target.value}`);
  };

  const onCountSelectChangeHandler = (e) => {
    setCountSelectValue(e.target.value);

    setSearchParams(`?_page=1&_per_page=${e.target.value}&${sortSelectValue}`);
  };

  const getActivePageNumber = () => {
    const pageNumber = questions?.next - 1;

    return pageNumber > 0 ? pageNumber : 1;
  };

  const cards = useMemo(() => {
    const questionsList = (questions?.data ?? questions) || [];

    return questionsList.filter((data) => {
      return data.question.toLowerCase().includes(searchValue.trim().toLowerCase());
    });
  }, [questions, searchValue]);

  const pagination = useMemo(() => {
    const totalCardsCount = questions?.pages ?? 0;

    return Array.from({ length: totalCardsCount }, (_, i) => i + 1);
  }, [questions]);

  const paginationHandler = (e) => {
    if (e.target.tagName === "BUTTON") {
      setSearchParams(`?_page=${e.target.textContent}&_per_page=${countSelectValue}&${sortSelectValue}`);
      controlsContainerRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className={cls.controlsContainer} ref={controlsContainerRef}>
        <SearchInput value={searchValue} onChange={onSearchChangeHandler} />
        <select className={cls.select} value={sortSelectValue} onChange={onSortSelectChangeHandler}>
          <option value="">Sort By</option>
          <hr />
          <option value="_sort=level">Level ASC</option>
          <option value="_sort=-level">Level DESC</option>
          <option value="_sort=completed">Completed ASC</option>
          <option value="_sort=-completed">Completed DESC</option>
        </select>

        <select className={cls.select} value={countSelectValue} onChange={onCountSelectChangeHandler}>
          <option value="10">10</option>
          <option value="15">15</option>
          <option value="20">20</option>
          <option value="25">25</option>
        </select>
      </div>
      {isLoading && <Loader />}
      {error && <p>{error}</p>}
      {cards.length === 0 && <p className={cls.noCardInfo}>No cards...</p>}

      <QuestionCardList cards={cards} />

      <div className={cls.paginationContainer} onClick={paginationHandler}>
        {pagination.map((item) => {
          return (
            <Button key={item} isActive={item === getActivePageNumber()}>
              {item}
            </Button>
          );
        })}
      </div>
    </>
  );
}
