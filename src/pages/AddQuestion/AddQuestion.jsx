import cls from "./AddQuestion.module.css";
import { Button } from "../../components/Button";
import { useActionState } from "react";
import { toast } from "react-toastify";
import { delayFn } from "../../helpers/delayFn";
import { API_URL } from "../../constants";
import { Loader } from "../../components/Loader";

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

        console.log(isClearForm);
        return isClearForm ? {} : question; // это говно попадает в formState
      } catch (e) {
        toast.error(e.message);
        return {};
      }
    },
    {
      clearForm: false,
    },
  );

  return (
    <>
      {isPending && <Loader />}

      <h1 className={cls.formTitle}>Add new question</h1>
      <div className={cls.formContainer}>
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

          <Button isDisabled={isPending}>Add question</Button>
        </form>
      </div>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. A alias aliquid animi assumenda consectetur
        cupiditate, earum eius fuga hic impedit modi nemo officia pariatur qui saepe, sint unde! Ab amet aspernatur aut
        commodi cum deleniti dolorem, dolores ducimus ea eaque error expedita harum impedit inventore ipsum iure maiores
        minus molestiae natus necessitatibus nihil nostrum numquam odio perferendis perspiciatis placeat qui quos saepe
        sapiente similique, sunt ullam velit voluptatibus? Ea eum ex id labore, molestias nesciunt omnis quis? Accusamus
        ad adipisci aliquam assumenda aut autem consequatur cum dolore dolores ea excepturi fuga, fugiat in, ipsum
        itaque iusto libero magnam molestias mollitia nemo nesciunt nihil nisi nostrum numquam odio officia perferendis
        porro, possimus provident quibusdam reiciendis rem reprehenderit repudiandae soluta tempore velit voluptatibus.
        Accusamus amet eligendi enim eum facere nulla officia omnis, quibusdam quidem ratione repellat saepe vero. Animi
        aut commodi cum deleniti dignissimos dolorem dolores doloribus eius et facere facilis id in incidunt itaque
        iusto laboriosam maiores necessitatibus, nisi officiis provident quas quasi quia ratione repellendus sequi
        tempore temporibus veniam voluptatem voluptates voluptatibus? Animi debitis delectus doloribus ducimus ea eos
        eveniet excepturi expedita libero maiores, maxime nam, necessitatibus nobis non numquam perspiciatis possimus
        quia quis quod rem, repudiandae sequi suscipit ut vero voluptates! Adipisci aliquam atque aut beatae debitis
        deserunt dicta dolores ea eligendi facere facilis, id in laboriosam laborum maxime minus, molestiae nemo nobis
        odit perferendis possimus quae ratione repudiandae sed tempore voluptatem, voluptatibus. Blanditiis deserunt
        doloribus hic odit omnis tempora voluptates. Alias aliquid, dicta dignissimos facilis, fuga incidunt libero
        nihil nisi officiis placeat porro sint! A adipisci alias aperiam asperiores at corporis cum cupiditate
        dignissimos distinctio eum ex explicabo facilis fuga in inventore laborum natus officiis perspiciatis quae quo
        repellendus reprehenderit sequi sint tenetur vel, veritatis voluptates. Aliquam aperiam, consequuntur dolor
        ducimus molestias nam nesciunt recusandae voluptas. Culpa est, officia? Aliquid aperiam consequatur dolor
        ducimus, harum ipsam minima natus, numquam omnis quaerat quos sapiente sequi. Adipisci architecto autem,
        cupiditate dignissimos, dolorem esse facere fugit itaque obcaecati placeat reiciendis sequi sint sunt tenetur
        unde, ut vero. Aperiam aut consectetur dolorum eaque eos incidunt iste modi obcaecati perspiciatis placeat porro
        quaerat quas qui quisquam quod reiciendis sunt tempora, vero? Cupiditate debitis et maiores, natus numquam
        officiis pariatur perspiciatis quibusdam voluptates. A adipisci aliquid amet architecto asperiores at aut
        blanditiis consequuntur dignissimos eius eligendi et, excepturi fugit harum, iure laborum nam necessitatibus
        numquam odio perferendis quidem ratione sed sequi totam unde, veniam vero voluptas voluptatem voluptates
        voluptatum? Adipisci alias, amet cumque delectus ex ipsa ipsam iure laboriosam nihil nisi odit, pariatur quae
        quaerat quia quibusdam recusandae repellendus. Aliquam aspernatur debitis distinctio dolores, ea eligendi
        explicabo in, inventore ipsam molestias natus numquam quibusdam quo repellendus repudiandae suscipit, tempora
        voluptas voluptatibus! Explicabo nulla quis tempore tenetur. Cupiditate deserunt doloribus facilis illum minus
        necessitatibus perferendis perspiciatis, qui quisquam recusandae repudiandae, sint temporibus ullam unde,
        veritatis vero voluptates. A alias aut, deleniti libero minus officiis placeat quaerat quasi quibusdam ullam.
        Accusamus dolor error esse est, et excepturi explicabo facilis ipsum necessitatibus, quod reprehenderit
        veritatis! Assumenda aut autem commodi consectetur consequuntur cupiditate dolore dolorum ea eligendi eos esse,
        et eum exercitationem explicabo id ipsum, iusto magni molestiae, neque pariatur quaerat quam sed sit sunt
        tempore vitae voluptate. Culpa distinctio eligendi odit, quibusdam quidem sint? Aliquid animi asperiores
        assumenda aut beatae consectetur consequatur corporis deleniti doloremque ea eos, exercitationem explicabo harum
        hic, id impedit incidunt laborum laudantium magni minima molestias neque obcaecati odio odit perspiciatis
        possimus quae quia quibusdam quidem quis quos reiciendis repellat repellendus similique temporibus vero
        voluptas. Alias animi consequatur distinctio id in libero optio placeat quaerat quasi quidem quos ratione
        repellat sequi sint sunt suscipit tenetur totam, vel velit voluptate? Accusantium aut beatae commodi delectus,
        deserunt dignissimos distinctio doloremque, doloribus ea esse explicabo id in itaque libero maxime molestias
        nesciunt nulla obcaecati officiis optio perferendis perspiciatis rem repellat repellendus sed sequi sit tempora
        temporibus voluptate voluptatibus. Accusamus dolore esse et facilis illum ipsam nesciunt, officia perspiciatis
        quaerat repellat? Harum incidunt inventore nihil nisi nostrum obcaecati quisquam, recusandae repudiandae?
        Aspernatur at deserunt dolore eum explicabo facere nemo nulla, odio qui quia ratione reiciendis sit sunt tenetur
        voluptas. Adipisci aliquid at cumque cupiditate eaque earum error, esse excepturi facilis fuga, harum hic id
        impedit incidunt laboriosam laudantium libero maiores nemo neque nihil nobis numquam odit officia officiis optio
        perspiciatis porro provident quam quia quisquam reiciendis rem repellendus reprehenderit sapiente sunt ullam
        voluptatum! A ab accusamus accusantium aperiam assumenda at autem culpa cupiditate dolorem dolores eius esse et
        explicabo fugiat impedit ipsam iure magnam, maiores maxime minus molestias necessitatibus nostrum, nulla odit
        pariatur perspiciatis quae sequi similique sit tempora totam unde veritatis voluptate? Accusamus ad alias
        aliquam atque autem consequatur cupiditate deleniti deserunt dolore dolorem dolores ducimus ea, earum error et
        eveniet exercitationem expedita, fuga fugit incidunt magni, minima molestiae mollitia nam nesciunt nisi non
        nostrum omnis placeat quo ratione repellendus rerum sapiente similique soluta velit vero? Asperiores dicta dolor
        eligendi, ipsam maiores natus nulla quasi quidem quis voluptatem. Alias blanditiis, doloremque eveniet facere
        impedit ipsa ipsum iste libero necessitatibus neque nisi nobis odit praesentium quidem repudiandae sed tempora,
        temporibus tenetur totam ullam unde ut velit veritatis! Ab accusantium aliquam asperiores assumenda beatae,
        corporis dignissimos dolor earum est explicabo facere inventore libero minus nemo quaerat quia ratione
        recusandae rem voluptas voluptatibus! Dolores eius, ex expedita, harum itaque labore magni natus quam quia sequi
        suscipit tenetur vel, voluptate. Architecto aspernatur assumenda fuga iusto nobis placeat quam quibusdam
        repellendus tenetur? Adipisci aliquam aperiam architecto aspernatur beatae corporis, deserunt dicta, dolorem ea
        eligendi enim eos est fuga fugiat itaque iusto magni maiores minima nesciunt non odio optio quibusdam quod sunt
        veniam? Accusamus aliquam, assumenda blanditiis deleniti dicta dolorem eos facilis ipsa nesciunt nisi
        perferendis quae reiciendis rem, saepe voluptas! A alias aliquam aut consequatur, deleniti eum eveniet explicabo
        facere fugiat inventore itaque laudantium minima minus mollitia nihil porro praesentium quas quasi qui quia
        recusandae reprehenderit repudiandae voluptate? Accusantium commodi cumque cupiditate delectus, deserunt dolores
        doloribus ducimus ea, eius enim error ex fugiat incidunt ipsum maxime nam obcaecati odio perferendis quas
        quibusdam quo quod ratione sequi soluta sunt suscipit voluptates. Aperiam architecto cumque doloribus,
        excepturi, fugiat fugit hic nam non nulla obcaecati repellat saepe sunt velit. A aliquam at aut culpa deleniti,
        dolorem ducimus facere fuga libero molestiae nemo neque nihil qui quo quod sapiente sequi soluta sunt velit
        voluptate! Consequatur cupiditate doloribus et excepturi, expedita minima modi provident saepe soluta vel
        voluptatem voluptatibus. Amet animi beatae corporis cupiditate deserunt dicta dolores doloribus maxime molestias
        nisi, officia, officiis perferendis possimus quia sint sunt tenetur voluptas. Ab ad assumenda beatae commodi
        consequatur dignissimos distinctio dolor dolorem dolorum eius et facilis in iure magnam mollitia, nemo, nulla
        omnis perspiciatis porro, provident quae quam quos repellendus sed sequi ullam ut voluptatibus! Dolore dolorem
        eligendi error facere fugiat itaque laboriosam magni minus molestias. Cupiditate dicta enim illum maiores maxime
        modi necessitatibus nobis sapiente! Ad earum id laborum maiores mollitia numquam saepe tempore vitae. Deserunt
        doloremque eaque nulla porro provident, unde vel? Blanditiis esse excepturi magnam neque nulla quidem repellat
        sapiente similique. Delectus dicta et excepturi neque numquam! Accusamus ex exercitationem minus non quis
        ratione totam unde. A accusantium ad aliquid, asperiores commodi consectetur, dolore ea et inventore iste iure
        maiores molestias mollitia nobis non nulla officia officiis optio quae quaerat quas quisquam reiciendis rem
        rerum tempora totam veniam! Alias aliquam amet aperiam beatae blanditiis culpa cumque delectus deserunt dolore
        doloribus earum enim error et eveniet exercitationem facere fuga fugiat laboriosam laborum laudantium magnam
        magni necessitatibus officia officiis pariatur quaerat quidem quisquam reprehenderit repudiandae, rerum sapiente
        similique sint sit velit veritatis voluptatem voluptatibus. Accusantium, in, quasi. Aut commodi, consequuntur
        distinctio est impedit nam reiciendis sed tempore. Amet assumenda consectetur distinctio eos facilis harum
        laudantium pariatur quam quibusdam vero! Ab assumenda, blanditiis corporis deserunt dicta dignissimos dolores
        eum fugit illo impedit in iure molestiae molestias neque odio odit optio perspiciatis quaerat quos repellat, sed
        tempora voluptates. Enim impedit odit perspiciatis quidem quos suscipit vero. Aperiam asperiores distinctio
        dolor ea earum eligendi est explicabo laborum magni minus necessitatibus nemo nihil officiis omnis quaerat quo
        sed sint tempora, totam voluptas! Alias aliquid animi distinctio dolore dolores ea eos, esse exercitationem
        facere ipsum numquam obcaecati optio perspiciatis sequi vero voluptate voluptatibus. Accusantium adipisci alias
        aliquam amet animi at beatae blanditiis consequatur doloremque ducimus ea enim expedita incidunt molestias odit
        officia officiis provident quae quia quidem ratione, sequi suscipit tempora tempore totam veritatis vitae?
        Accusantium adipisci animi architecto commodi consectetur culpa distinctio eaque eos harum hic ipsa laborum
        laudantium, modi nemo nostrum omnis quos, ratione reiciendis repudiandae sint soluta temporibus velit. Ad
        asperiores consequatur cumque debitis deserunt doloremque, ea earum error esse excepturi fugiat harum illo
        impedit ipsa ipsum iure libero, nostrum officia pariatur praesentium quibusdam, sequi tenetur vitae voluptatibus
        voluptatum? Amet eveniet ipsa neque officiis provident quasi repellendus tempore unde voluptas, voluptates?
        Consequatur consequuntur debitis dicta, dignissimos distinctio eligendi itaque iure laudantium nesciunt nisi,
        numquam perferendis provident qui rem rerum ullam vero? Ab alias aperiam beatae commodi culpa, dolorum earum
        enim fugiat illum iure maiores non quisquam repudiandae, sint ullam vitae.
      </p>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam autem consequuntur debitis deleniti dolore
        dolorem, doloribus ea eos et fugiat hic ipsa ipsam laboriosam molestiae, provident ratione temporibus ut
        voluptates! Accusantium adipisci alias aliquam at beatae blanditiis cupiditate delectus dignissimos doloremque
        ea eligendi, ex fuga, id incidunt ipsam libero natus numquam perspiciatis porro qui quod reiciendis suscipit,
        voluptas? Ab accusamus accusantium aperiam asperiores aspernatur at atque beatae consequatur corporis cum
        debitis delectus deleniti dicta distinctio dolor error esse et facere fugiat, ipsa laboriosam laborum maiores
        maxime minima minus molestiae nemo nesciunt nobis nostrum obcaecati odio pariatur praesentium quos ut vel velit
        veritatis? Beatae consequatur cum deleniti facilis nobis quis quo, tempore. Deserunt dolor dolorem eligendi
        exercitationem nulla odit quaerat rem totam! Autem commodi distinctio illo labore libero perferendis quam quo
        saepe ullam vero. Commodi doloremque in ipsa laboriosam minus nihil non, quia sapiente sunt velit. Dicta dolorem
        doloremque fugiat fugit laboriosam quo. Accusamus alias aliquid, beatae commodi consectetur cum distinctio
        dolore dolorum ducimus esse expedita fugiat id laborum libero mollitia nesciunt numquam odit quae quos,
        repellendus rerum sequi ut. Accusantium adipisci delectus doloremque dolores enim esse illo, ipsum iste minima
        molestiae natus numquam quia quis recusandae totam, voluptate voluptates! Adipisci cupiditate explicabo magnam
        nam numquam, pariatur quod sunt unde voluptatem voluptates. Aliquid autem dignissimos distinctio doloribus eos
        excepturi expedita facere hic impedit incidunt ipsa magni molestias nam necessitatibus nisi, perferendis porro,
        provident ratione rerum similique sunt totam ut veritatis. Ab accusantium aliquid consequuntur, dolorem est,
        fugiat in ipsam magni nesciunt nulla numquam placeat possimus quas quidem repudiandae suscipit totam velit vero?
        Aliquam ea, incidunt ipsum maxime nulla vero. Ab aliquid architecto assumenda at culpa dicta eos ex expedita
        explicabo facere, illo ipsum itaque, labore laudantium magni neque nostrum obcaecati odio perspiciatis porro
        quam quis repellat sint sunt temporibus tenetur ullam vero. Consectetur dolore, dolorem expedita sed sequi
        similique! Asperiores, at, laboriosam! Architecto atque distinctio, fuga fugit incidunt ipsa, magni minima
        molestiae nulla quidem quisquam rem sed sit unde, voluptates. Distinctio, doloribus eum, id illo ipsam maxime,
        natus officiis quae quia tenetur velit voluptas? Autem consequuntur delectus dolorem eaque enim est ex fugit
        laborum neque, nihil non obcaecati provident quaerat, qui soluta tempora ut? Ab amet commodi consequatur dolor
        earum harum incidunt iste magni molestias pariatur quaerat, quod voluptas! Cumque deserunt dicta eum laborum
        molestiae omnis quo repudiandae sunt tempore ullam? Error et perferendis quasi quo voluptatibus! Autem
        blanditiis consequuntur delectus esse est explicabo facere fugiat harum ipsum itaque labore modi officia
        recusandae, rem sequi unde vel veritatis. Eligendi ex, expedita! Adipisci amet aperiam at blanditiis commodi
        consectetur culpa, dignissimos distinctio dolores dolorum ducimus ea eos eveniet facere fugiat in, labore maxime
        molestias mollitia nihil, non nostrum nulla officia perferendis porro provident quam quis reprehenderit rerum
        tempore temporibus totam ut voluptatum? Ad, alias beatae consectetur dignissimos doloribus ea eligendi eos
        eveniet facere iure laborum neque quae, quasi quod repellendus tempore vel! Eveniet, nisi officia! Accusamus,
        aspernatur atque dolorum est necessitatibus officia tempora ullam? Architecto deleniti dolor doloremque, magnam
        quae suscipit ullam? Accusamus amet deserunt dignissimos dolorem eum ex, expedita fugiat id illo in incidunt
        inventore, laborum laudantium molestias necessitatibus numquam officia pariatur placeat quod quos recusandae
        sunt tempora voluptatibus. Animi architecto doloribus harum ipsa magnam nemo odio quibusdam similique. A ab
        adipisci amet asperiores at atque doloremque eligendi hic illo magni, modi mollitia nesciunt nulla, placeat
        praesentium quibusdam rerum saepe vitae voluptate voluptatem. At distinctio, dolore eveniet explicabo facilis
        fugit inventore itaque minima, minus natus quia sapiente similique tempore? Accusamus ad culpa cumque delectus
        deleniti dignissimos dolore eaque esse est et facere illum maxime natus nihil optio placeat quae quisquam quo
        recusandae, repellat saepe similique soluta sunt tempora tenetur ullam unde voluptas? Accusamus aliquam culpa
        debitis dignissimos dolor, ea ipsam iure labore molestiae, nostrum placeat quae recusandae repellendus saepe
        tempora. Aperiam ducimus et excepturi laborum natus, numquam quasi tempora totam! Asperiores ea error esse
        facilis fuga fugiat illum ipsum maiores, natus non numquam, quo ratione ullam. Alias expedita neque perferendis
        praesentium repudiandae. Earum eveniet ex fugiat illum inventore, iure minima minus nemo nesciunt nobis odit
        officiis quia quis? Ab aliquam dolorum earum eligendi incidunt non obcaecati repellendus veritatis voluptatum?
        At excepturi explicabo fuga ipsa ipsum libero magnam molestiae nemo quia repellat. Cupiditate, deserunt dolores
        ducimus eos iusto laboriosam maxime mollitia totam ut voluptatum. Accusantium assumenda deleniti deserunt dolore
        doloremque eius iusto laborum tenetur, vero voluptates? Delectus doloremque et expedita iste labore magni
        maiores minus mollitia perferendis porro, quasi repellat sint voluptatem. Earum eos magni nemo quae suscipit.
        Beatae consequuntur corporis debitis dolores error facilis quaerat, ratione voluptatibus. Ab cum distinctio eius
        est exercitationem fugit hic impedit incidunt, inventore laborum, laudantium maxime nam nisi perspiciatis porro
        praesentium quasi repellendus repudiandae rerum sequi ut vel voluptas? Architecto deleniti deserunt dolor iste
        quam? Accusamus accusantium aperiam dignissimos dolores laboriosam, nemo perferendis sunt. Cupiditate dolorem
        eaque eum ex illo ipsa molestias mollitia nam necessitatibus! Adipisci atque consequatur cupiditate ratione
        saepe! Delectus earum impedit labore quam. Ab beatae commodi, corporis culpa dicta dolor esse eveniet expedita
        facilis fuga id impedit incidunt iste iure nemo neque, nobis nostrum odit officiis quam quas quasi quo quod
        repellat repellendus reprehenderit, sed tempore temporibus totam unde vel veniam voluptatem voluptatum! Ad
        architecto deserunt dolor error ex quam quia. Aspernatur atque consectetur cum dignissimos distinctio eaque eius
        eligendi enim eum ex id illum inventore magnam natus, nemo nobis nostrum odio, perferendis placeat qui quidem
        ratione recusandae reprehenderit rerum sapiente tenetur voluptatibus? Alias aspernatur, enim error est itaque
        iure laudantium necessitatibus, nobis, odit provident quae quo unde veniam! Consequuntur esse eveniet, id iure
        natus neque obcaecati porro, ratione repellendus reprehenderit sapiente sed velit. Ab aperiam assumenda cum,
        ducimus ea eos error est ex fuga harum illo impedit inventore libero maiores minima mollitia nisi, omnis
        perspiciatis quaerat quo rem reprehenderit soluta tempore tenetur vitae voluptate, voluptatem? Modi, ratione,
        voluptas? A commodi cumque necessitatibus, quod rerum sequi velit vero! Aliquam beatae consectetur eligendi
        expedita, laboriosam nemo, nisi non nulla odio officia placeat quaerat quis recusandae, sed sequi. Accusamus
        accusantium alias enim minima natus. At magnam praesentium quo. Aspernatur aut beatae corporis doloribus ducimus
        eligendi enim, est eveniet facere facilis harum illum impedit inventore ipsa laboriosam magni maiores modi nam,
        nesciunt nulla numquam odio porro qui quia quidem quisquam quod rerum sed soluta sunt! Animi consequatur,
        corporis dicta distinctio dolores earum excepturi ipsam iure molestiae nulla optio quam quibusdam ratione
        repellendus repudiandae sunt vel voluptate. Ab, adipisci alias aliquam commodi delectus deleniti dignissimos
        dolores ea eligendi enim, esse est exercitationem fuga id in incidunt ipsum iure labore laboriosam laudantium
        maiores molestiae molestias numquam obcaecati perferendis placeat porro possimus qui quibusdam ratione,
        recusandae reprehenderit sed ullam vel veritatis voluptates voluptatum. Earum iure libero molestias quis
        repellendus temporibus unde, voluptates. Amet architecto asperiores beatae consequatur consequuntur cupiditate
        dolorem earum eligendi hic impedit incidunt ipsum iure magni maiores, nam numquam obcaecati odit porro
        provident, ratione recusandae sint tempore temporibus unde ut voluptates voluptatum? Aperiam corporis et
        molestias. Ipsum nisi officiis quisquam quo repudiandae? Enim facere impedit laboriosam laborum odio optio quod
        repellendus voluptatem. Quas quisquam reprehenderit voluptatibus. Aspernatur, eligendi eum ex iusto numquam
        officia repellat totam ullam voluptas. Aliquid blanditiis distinctio dolorem, eos id labore molestias optio
        placeat quasi qui soluta totam vel? Eius, facilis ipsam iste nam necessitatibus nemo temporibus velit.
        Accusantium debitis hic voluptatibus. Amet iure maxime nesciunt officia possimus quam. Aperiam consequatur
        dolorum earum eius laboriosam, nesciunt ratione saepe voluptate. A accusantium aliquam, assumenda cupiditate
        delectus distinctio dolor esse exercitationem explicabo incidunt, itaque iusto laboriosam modi, nihil nulla
        obcaecati odit officiis placeat provident quas quia quis rem repellat rerum sapiente temporibus totam vel!
        Consectetur corporis, deserunt eveniet expedita facilis in modi molestias nisi omnis provident qui temporibus
        ullam. Architecto deserunt fugit magnam modi, nisi placeat porro quos rem. Accusamus adipisci cupiditate
        deleniti dolorum, eius fuga, illo iste quia rerum, sint suscipit vero. A, animi architecto aspernatur assumenda
        atque consequatur deleniti dolorum eos error et ex exercitationem in incidunt inventore ipsa iusto libero nam,
        nemo nobis nostrum numquam odit perferendis quaerat quia quisquam quo repellat reprehenderit saepe sit suscipit
        ullam unde velit voluptate? Consequuntur ipsam minus sit? Aliquam amet asperiores cumque dignissimos eos, ex,
        expedita id maiores obcaecati officiis omnis tempore, vel veritatis. Dolore eum fugit possimus quas, rem totam
        voluptatum? Asperiores autem delectus eos eveniet, excepturi fugit laudantium nulla obcaecati omnis possimus
        quisquam sint vel, velit vero voluptate voluptatibus voluptatum! Consequuntur delectus earum eum ipsam nam
        repudiandae totam ullam ut! Ab autem delectus exercitationem impedit libero maxime nobis officia vitae.
        Accusamus commodi cumque cupiditate, excepturi maxime molestiae numquam placeat soluta tempore veniam? Adipisci
        consectetur consequuntur doloremque expedita fugit harum qui voluptas. Ab aspernatur autem consequatur
        consequuntur deserunt, distinctio dolorem, dolores eaque earum esse facilis fugit illo iure, molestias nam
        necessitatibus neque nesciunt nihil nulla obcaecati optio possimus reiciendis repellat soluta sunt tempore
        voluptate voluptatibus? Accusamus animi at eligendi fugit ipsam maxime minus non praesentium reprehenderit.
        Assumenda blanditiis consequuntur esse exercitationem, facilis libero nihil numquam quaerat quam quas quidem
        quis ratione reprehenderit sint unde ut velit vero, voluptatibus! Cum fugiat inventore ipsam nemo provident
        quam, sapiente!
      </p>
    </>
  );
}

export default AddQuestion;
