import cls from "./QuestionForm.module.css";
import { Button } from "../Button";

export function QuestionForm({ formAction, formState, isPending, submitBtnText }) {
  return (
    <form className={cls.form} action={formAction}>
      <div className={cls.formControl}>
        <label htmlFor="questionField">Question: </label>
        <textarea
          defaultValue={formState.question}
          name="question"
          id="questionField"
          cols="30"
          rows="2"
          required
          placeholder="Please enter a question"
        ></textarea>
      </div>

      <div className={cls.formControl}>
        <label htmlFor="answerField">Short Answer: </label>
        <textarea
          defaultValue={formState.answer}
          name="answer"
          id="answerField"
          cols="30"
          rows="2"
          required
          placeholder="Please enter a short answer"
        ></textarea>
      </div>

      <div className={cls.formControl}>
        <label htmlFor="descriptionField">Description: </label>
        <textarea
          defaultValue={formState.description}
          name="description"
          id="descriptionField"
          cols="30"
          rows="5"
          required
          placeholder="Please enter a full description"
        ></textarea>
      </div>

      <div className={cls.formControl}>
        <label htmlFor="resourcesField">Resources: </label>
        <textarea
          defaultValue={formState.resources}
          name="resources"
          id="resourcesField"
          cols="30"
          rows="5"
          required
          placeholder="Please enter resources separated by commas"
        ></textarea>
      </div>

      <div className={cls.formControl}>
        <label htmlFor="levelField">Level: </label>
        <select name="level" id="levelField" className={cls.select} defaultValue={formState.level}>
          <option value="1">1 - easiest</option>
          <option value="2">2 - medium</option>
          <option value="3">3 - hardest</option>
        </select>
      </div>

      <div className={cls.formControl}>
        <div className={cls.clearForm}>
          <input
            className={cls.checkbox}
            type="checkbox"
            name="clearForm"
            id="clearFormField"
            defaultChecked={formState.clearForm}
          />
          <span>clear form after submitting?</span>
        </div>
      </div>

      <Button isDisabled={isPending}>{submitBtnText}</Button>
    </form>
  );
}
