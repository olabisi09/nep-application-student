import { Field, FormikProvider, FormikValues, useFormik } from "formik";
import { ReactComponent as Avatar } from "../../assets/Group 48095481.svg";
import styles from "./styles.module.scss";
import Button from "../../custom/button/button";
import Input from "../../custom/mainInput/input";
// import CustomSelect from "../../custom/select/select";

const AddQualifications = () => {
  const formik = useFormik<FormikValues>({
    initialValues: {
      institutionAttended: "",
      Discipline: "",
      CGPA: "",
      StartDate: "",
      EndDate: "",
      TranscriptCertificate: "",
      NYSCCertificate: "",
      ExpirationDays: "",
    },
    onSubmit: (data, { resetForm }) => {},
    // validationSchema: validationRules,
  });

  return (
    <main className={styles.modalMain}>
      <section>
        <p className={styles.modalHeading}>Qualification</p>
        <p className={styles.modalParagraph}>
          Input details of your attended qualifications (if any)
        </p>
        <div className={styles.line}></div>
      </section>

      <section>
        <FormikProvider value={formik}>
          <form>
            <Input
              
              name="Title"
              placeholder="Institution attended"
              label="Institution attended"
            />
            <Input
              name="Title"
              placeholder="Discipline "
              label="Discipline"
            />
            <Input
              name="Title"
              placeholder="CGPA"
              label="CGPA"
            />
            <div className={styles.half}>
              <Input
                name="Title"
                placeholder="Start Date"
                label="Start Date"
              />
              <Input
                name="Title"
                placeholder="End Date"
                label="End Date"
              />
              </div>
           
          

          </form>
        </FormikProvider>
        <section className={styles.btnSection}>
          <div className={styles.btnWidth}>
            <Button
              disabled={false}
              className={styles.whiteBtn}
              text={"Previous"}
            />
            <Button disabled={false} text={"Save & Continue"} />
          </div>
        </section>
        </section>
    </main>
  );
};
export default AddQualifications;
