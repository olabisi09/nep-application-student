import { Field, FormikProvider, FormikValues, useFormik } from "formik";
import { ReactComponent as Avatar } from "../../assets/Group 48095481.svg";
import styles from "./styles.module.scss";
import Button from "../../custom/button/button";
import Input from "../../custom/mainInput/input";
import Upload from "../../custom/upload/upload";
// import CustomSelect from "../../custom/select/select";

const AddInstitute = () => {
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
        <p className={styles.modalHeading}>Institution</p>
        <p className={styles.modalParagraph}>
          Input details of your attended institution (if any)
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
              <>
            <Upload
              // label="Valid ID Card"
              description={<p>Upload Transcript/Certificate *</p>}
              accept="pdf,mp3,wav,ogg"
              allowedFormats={["Upload result"]}
              // onChange={handleMaterialsChange}
              fileName={"materials?.name"}
            />
            {formik.touched.materials && formik.errors.materials ? (
              <div className="error">{`${formik.errors.materials.toString()}`}</div>
            ) : null}
          </>
          <>
            <Upload
              // label="Valid ID Card"
              description={<p>Upload NYSC Certificate *</p>}
              accept="pdf,mp3,wav,ogg"
              allowedFormats={["Upload result"]}
              // onChange={handleMaterialsChange}
              fileName={"materials?.name"}
            />
            {formik.touched.materials && formik.errors.materials ? (
              <div className="error">{`${formik.errors.materials.toString()}`}</div>
            ) : null}
          </>
           
          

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
export default AddInstitute;
