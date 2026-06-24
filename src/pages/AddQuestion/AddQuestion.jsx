import cls from "./AddQuestion.module.css";
import { useActionState } from "react";
import { toast } from "react-toastify";
import { delayFn } from "../../helpers/delayFn";
import { API_URL } from "../../constants";
import { Loader } from "../../components/Loader";
import { QuestionForm } from "../../components/QuestionForm";

function AddQuestion() {
  const [formState, formAction, isPending] = useActionState(
    async (_previousState, formData) => {
      try {
        await delayFn();
        // console.log({ formData: Object.fromEntries(formData) });
        // console.log(formData.get("level"));

        const isClearForm = formData.get("clearForm");

        const res = await fetch(`${API_URL}/react`, {
          method: "POST",
          body: JSON.stringify({
            question: formData.get("question"),
            answer: formData.get("answer"),
            description: formData.get("description"),
            resources: formData.get("resources").split(","),
            level: Number(formData.get("level")),
            completed: false,
            editDate: null,
          }),
        });

        if (!res.ok) {
          throw new Error(`Status ${res.status}: ${res.statusText}`);
        }

        const question = await res.json();
        toast.success("New question is successfully created!");

        return isClearForm ? {} : question; // это говно попадает в formState
      } catch (e) {
        toast.error(e.message);
        return {};
      }
    },
    {
      clearForm: false /*initialState - изначальный formState*/,
    },
  );

  return (
    <>
      {isPending && <Loader />}

      <h1 className={cls.formTitle}>Add new question</h1>
      <div className={cls.formContainer}>
        <QuestionForm
          submitBtnText="Add question"
          formAction={formAction}
          formState={formState}
          isPending={isPending}
        />
      </div>
    </>
  );
}

export default AddQuestion;
