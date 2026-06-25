// import cls from "./EditQuestionPage.module.css";

import { startTransition, useActionState, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { Loader } from "../../components/Loader";
import { QuestionForm } from "../../components/QuestionForm";
import { API_URL } from "../../constants";
import { dateFormat } from "../../helpers/dateFormat";
import { delayFn } from "../../helpers/delayFn";
import { useFetch } from "../../hooks/useFetch";
import cls from "./EditQuestionPage.module.css";

export default function EditQuestionPage() {
  const navigate = useNavigate();
  const [question, setQuestion] = useState(null);
  const { id } = useParams();

  const [formState, formAction, isPending] = useActionState(async (prevState, payload) => {
    if (payload.init) return payload.data;

    try {
      await delayFn();
      // console.log({ formData: Object.fromEntries(formData) });
      // console.log(formData.get("level"));

      const isClearForm = payload.get("clearForm");

      const res = await fetch(`${API_URL}/react/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          question: payload.get("question"),
          answer: payload.get("answer"),
          description: payload.get("description"),
          resources: payload.get("resources").split(","),
          level: Number(payload.get("level")),
          completed: false,
          editDate: dateFormat(new Date()),
        }),
      });

      if (!res.ok) {
        throw new Error(`Status ${res.status}: ${res.statusText}`);
      }

      const question = await res.json();
      toast.success("New question is edited successfully!");

      return isClearForm ? {} : question; // это говно попадает в formState
    } catch (e) {
      toast.error(e.message);
      return {};
    }
  }, {});

  const [fetchQuestion, isLoading] = useFetch(async () => {
    const response = await fetch(`${API_URL}/react/${id}`);
    const data = await response.json();

    setQuestion(data);
    startTransition(() => formAction({ data, init: true }));
  });

  const [removeQuestion, isRemoveLoading] = useFetch(async () => {
    await fetch(`${API_URL}/react/${id}`, { method: "DELETE" });

    toast.success("The question has been successfully removed!");
    navigate("/");
  });

  useEffect(() => {
    fetchQuestion();
  }, []);

  const isLoadingState = useMemo(() => {
    return isRemoveLoading || isLoading;
  }, [isRemoveLoading, isLoading]);

  const onRemoveQuestionHandler = () => {
    const isRemove = confirm("Are you sure you want to remove this question?");

    if (isRemove) {
      removeQuestion();
    }
  };

  return (
    <>
      {isLoadingState && <Loader />}

      {question && (
        <div>
          <h1 className={cls.formTitle}>Edit question</h1>

          <div className={cls.formContainer}>
            <button className={cls.removeBtn} disabled={isLoadingState} onClick={onRemoveQuestionHandler}>
              X
            </button>

            <QuestionForm
              submitBtnText="Edit question"
              formAction={formAction}
              formState={formState}
              isPending={isLoadingState}
            />
          </div>
        </div>
      )}
    </>
  );
}
