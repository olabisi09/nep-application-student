import { useAtom } from "jotai";
import { FormikValues, useFormikContext } from "formik";

import { CheckBox, Input, Upload } from "../../../custom";
import styles from "../styles.module.scss";
import { WorkHistoryAtom } from "../../../state";

import { ReactComponent as TrashIcon } from "../../../assets/trash.svg";
import { ReactComponent as EditIcon } from "../../../assets/pencil-paper.svg";

const WorkHistory = () => {
  const [workHistory, setWorkHistory] = useAtom(WorkHistoryAtom);
  const { values, setFieldValue } = useFormikContext<FormikValues>();

  const handleAddInstitution = () => {
    setWorkHistory((prev) => [
      ...prev,
      {
        company: values.company,
        position: values.position,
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
        <h2>Work History</h2>
        <p>All fields marked with a (*) are required.</p>
      </section>

      <hr />
      <div className={styles.section}>
        {workHistory?.length > 0 &&
          workHistory?.map((x) => (
            <section key={x.company} className="space-between">
              <div>
                <h5>{x.company}</h5>
                <small>
                  {x.startDate} - {x.endDate}
                </small>
              </div>

              <div className="small-gap">
                <button type="button" className={styles.transparentBtn}>
                  <EditIcon />
                </button>

                <button type="button" className={styles.transparentBtn}>
                  <TrashIcon />
                </button>
              </div>
            </section>
          ))}
        <br />

        <div>
          <Input name="company" label="Company" placeholder="Enter company" />
          <div className={styles.checkbox}>
            <CheckBox label="Current Job" />
          </div>
        </div>

        <br />

        <Input name="position" label="Position" placeholder="Enter position" />

        <br />

        <section className={styles.grid}>
          <Input name="startDate" label="Start Date" placeholder="Enter date" />
          <Input name="endDate" label="End Date" placeholder="Enter date" />
        </section>

        <br />
        <Upload name="upload" label="Evidence of Employment" />
        <br />

        <button
          onClick={handleAddInstitution}
          className={styles.addQualification}
        >
          <div>
            <span>+</span>
          </div>

          <span>
            <b>Add Work</b>
          </span>
        </button>
      </div>
    </>
  );
};

export default WorkHistory;
