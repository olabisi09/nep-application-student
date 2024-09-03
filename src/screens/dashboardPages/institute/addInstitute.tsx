import { ReactComponent as Plus } from "../../../assets/+.svg";
import styles from "../dashboardPage.module.scss";
import Button from "../../../custom/button/button";
import AddForm from "./addForm";
import { useState } from "react";
interface FormData {
  Company: string;
  Position: string;
  StartDate: string;
  EndDate: string;
  isChecked: boolean;
}

interface Form {
  id: number;
  formData: FormData;
}

interface AddFormProps {
  formData: FormData;
  updateFormData: (id: number, data: FormData) => void;
  id: number;
}

const AddInstituteForm = () => {
  const [forms, setForms] = useState<Form[]>([
    {
      id: 0,
      formData: {
        Company: "",
        Position: "",
        StartDate: "",
        EndDate: "",
        isChecked: false,
      },
    },
  ]);
  const [formData, setFormData] = useState<FormData[]>([]);

  const addNewForm = () => {
    const newId = forms.length;
    setForms([
      ...forms,
      {
        id: newId,
        formData: {
          Company: "",
          Position: "",
          StartDate: "",
          EndDate: "",
          isChecked: false,
        },
      },
    ]);
  };

  const removeForm = (id: number) => {
    setForms(forms.filter((form) => form.id !== id));
  };

  const updateFormData = (id: number, data: FormData) => {
    const updatedForms = forms.map((form) =>
      form.id === id ? { ...form, formData: data } : form
    );
    setForms(updatedForms);
    setFormData(updatedForms.map((form) => form.formData));
  };

  const saveFormData = () => {
    localStorage.setItem("workHistory", JSON.stringify(formData));
  };

  return (
    <main className={styles.modalMain}>
      <section>
        <p className={styles.modalHeading}>Institute</p>
        <p className={styles.modalParagraph}>
          All fields marked with a (*) are required.
        </p>
        <div className={styles.line}></div>
      </section>

      <section>
        {forms.map((form, index) => (
          <div key={form.id}>
            <AddForm
              formData={form.formData}
              updateFormData={updateFormData}
              id={form.id}
            />
            {index !== 0 && <p onClick={() => removeForm(form.id)}>Remove</p>}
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
          <Button
            disabled={false}
            className={styles.whiteBtn}
            text={"Previous"}
          />
          <Button
            onClick={saveFormData}
            disabled={false}
            text={"Save & Continue"}
          />
        </div>
      </section>
    </main>
  );
};

export default AddInstituteForm;
