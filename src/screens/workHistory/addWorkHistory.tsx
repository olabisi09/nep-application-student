import { ReactComponent as Plus } from "../../assets/+.svg";
import styles from "./styles.module.scss";
import Button from "../../custom/button/button";
import AddForm from "./addForm";
import { useState } from "react";

const AddWorkHistory = () => {
  const [forms, setForms] = useState([{ id: 0, component: <AddForm key={0} /> }]);
  const [formData, setFormData] = useState<FormData[]>([]);

  const addNewForm = () => {
    const newId = forms.length;
    setForms([...forms, { id: newId, component: <AddForm key={newId} /> }]);
  };

  const removeForm = (id:number) => {
    setForms(forms.filter((form) => form.id !== id));
  };

 
  

  const saveFormData = () => {
    localStorage.setItem("workHistory", JSON.stringify(formData));
    // You can also perform other actions like submitting the data to a server
  };

  return (
    <main className={styles.modalMain}>
      <section>
        <p className={styles.modalHeading}>Work History</p>
        <p className={styles.modalParagraph}>
          All fields marked with a (*) are required.
        </p>
        <div className={styles.line}></div>
      </section>

      <section>
        {forms.map((form, index) => (
          <div key={form.id}>
            {form.component}
            {index !== 0 && <button onClick={() => removeForm(form.id)}>Remove</button>}
          </div>
        ))}

        <div onClick={addNewForm} className={styles.group}>
          <span className={styles.add}>
            <Plus />
            <p>Add Work</p>
          </span>
          <p>Skip</p>
        </div>
      </section>

      <section className={styles.btnSection}>
        <div className={styles.btnWidth}>
          <Button disabled={false} className={styles.whiteBtn} text={"Previous"} />
          <Button  onClick={saveFormData}  disabled={false} text={"Save & Continue"} />
        </div>
      </section>
    </main>
  );
};

export default AddWorkHistory;
