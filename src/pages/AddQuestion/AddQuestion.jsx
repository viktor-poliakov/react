import cls from "./AddQuestion.module.css";
import { Button } from "../../components/Button";

export function AddQuestion(props) {
  return (
    <>
      <h1 className={cls.formTitle}>Add new question</h1>
      <div className={cls.formContainer}>
        <form className={cls.form}>
          <div className={cls.formControl}>
            <label htmlFor="questionField">Question: </label>
            <textarea
              defaultValue={"defaultValue"}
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
              defaultValue={"defaultValue"}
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
              defaultValue={"defaultValue"}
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
              defaultValue={"defaultValue"}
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
            <select name="level" id="levelField" className={cls.select}>
              <option disabled>Question level</option>
              <br />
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
                defaultValue={true}
              />
              <span>clear form after submitting?</span>
            </div>
          </div>

          <Button>Add question</Button>
        </form>
      </div>
    </>
  );
}
