import { Field, FormikProvider, FormikValues, useFormik } from "formik";
import { ReactComponent as Avatar } from "../../assets/Group 48095481.svg";
import styles from "./styles.module.scss";
import Button from "../../custom/button/button";
import Input from "../../custom/input/input";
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
            <Field
              as={Input}
              name="Title"
              placeholder="Institution attended"
              displayInput="text"
              label="Institution attended"
            />
            <Field
              as={Input}
              name="Title"
              placeholder="Discipline "
              displayInput="text"
              label="Discipline"
            />
            <Field
              as={Input}
              name="Title"
              placeholder="CGPA"
              displayInput="text"
              label="CGPA"
            />
            <div className={styles.half}>
              <Field
                as={Input}
                name="Title"
                placeholder="Start Date"
                displayInput="text"
                label="Start Date"
              />
              <Field
                as={Input}
                name="Title"
                placeholder="End Date"
                displayInput="text"
                label="End Date"
              />
              </div>
           
          

          </form>
        </FormikProvider>

        {/* <Field
            as={Input}
            name="PublishedDate"
            placeholder="Select Date"
            displayInput="date"
            label="Publish Date"
          /> */}
        {/* {materials?.name === null || materials?.name === undefined ? (
            <>
              <Upload
                // label="Valid ID Card"
                description={<p>Upload Content</p>}
                accept="pdf,mp3,wav,ogg"
               
                allowedFormats={[" (pdf, mp3, wav, ogg)"]}
                onChange={handleMaterialsChange}
                fileName={materials?.name}
              />
              {formik.touched.materials && formik.errors.materials ? (
                <div className="error">{`${formik.errors.materials.toString()}`}</div>
              ) : null}
            </>
          ) : (
            <div className={styles.uploaded}>
              <FileUploaded />
              <span>{materials?.name}</span>
              {materials && (
                <span>{(materials?.size / 1024).toFixed(2)}MB</span>
              )}
              <Close className={styles.pointer} onClick={cancelIdMaterial} />
            </div>
          )} */}

        <section className={styles.btnSection}>
          <Button
            disabled={false}
            className={styles.whiteBtn}
            text={"Previous"}
          />

          <Button disabled={false} text={"Save & Continue"} />
        </section>
      </section>
    </main>
  );
};
export default AddInstitute;
