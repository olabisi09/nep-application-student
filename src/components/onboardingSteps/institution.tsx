import { FormikValues, useFormikContext } from "formik";
import { ReactComponent as Trash } from "../../assets/trash.svg";
import { ReactComponent as Edit } from "../../assets/pencil-paper.svg";
import { Input } from "../../custom";
import Upload from "../../custom/upload/upload";
import styles from "./styles.module.scss";
import { useAtom } from "jotai";
import { institutionAtom } from "../../state";

const Institution = () => {
  const [institution, setInstitution] = useAtom(institutionAtom);
  const { values, setFieldValue } = useFormikContext<FormikValues>();

  const handleAddInstitution = () => {
    setInstitution((prev) => [
      ...prev,
      {
        institution: values.institution,
        discipline: values.discipline,
        grade: values.grade,
        startDate: values.startDate,
        endDate: values.endDate,
      },
    ]);
    setFieldValue("institution", "");
    setFieldValue("discipline", "");
    setFieldValue("grade", "");
    setFieldValue("startDate", "");
    setFieldValue("endDate", "");
  };

  return (
    <>
      <section className={styles.section}>
        <h2>Institutions</h2>
        <br />
        <p>Input details of your attended institutions (if any)</p>
      </section>

      <hr />
      <div className={styles.section}>
        {institution?.length > 0 &&
          institution?.map((x) => (
            <section key={x.institution} className="space-between">
              <div>
                <h5>{x.institution}</h5>
                <small>
                  {x.startDate} - {x.endDate}
                </small>
              </div>
              <div className="small-gap">
                <button type="button" className={styles.transparentBtn}>
                  <Edit />
                </button>
                <button type="button" className={styles.transparentBtn}>
                  <Trash />
                </button>
              </div>
            </section>
          ))}
        <br />

        <Input
          name="institution"
          label="Institution attended"
          placeholder="Enter institution"
        />
        <Input
          name="discipline"
          label="Discipline"
          placeholder="Enter discipline"
        />
        <Input name="grade" label="Grade" placeholder="Enter grade" />

        <section className={styles.grid}>
          <Input name="startDate" label="Start Date" placeholder="Enter date" />
          <Input name="endDate" label="End Date" placeholder="Enter date" />
        </section>

        <br />
        <Upload name="upload" label="Upload Certificate" />
        <br />

        <button
          onClick={handleAddInstitution}
          className={styles.addQualification}
        >
          <div>
            <span>+</span>
          </div>
          
          <span>
            <b>Add Institution</b>
          </span>
        </button>
      </div>
    </>
  );
};

export default Institution;
