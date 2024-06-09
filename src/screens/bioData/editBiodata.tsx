import { Field, FormikProvider, FormikValues, useFormik } from "formik";
import { ReactComponent as Avatar } from "../../assets/Group 48095481.svg";
import styles from "./styles.module.scss";
import Button from "../../custom/button/button";
import Input from "../../custom/input/input";
import CustomSelect from "../../custom/select/select";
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
        <p className={styles.modalHeading}>Personal Information</p>
        <p className={styles.modalParagraph}>All fields marked with a (*) are required.</p>
        <div className={styles.line}></div>
      </section>
      <section className={styles.section1}>
        <div className={styles.textWrapper}>
          <div className={styles.text1}>Upload your passport photograph </div>
          <div>
            <b>Requirements:</b>
            <ul style={{ paddingLeft: "2rem" }}>
              <li>Picture must be Clear</li>
              <li>Max photo size 500kb</li>
              <li>Must not be older than 6 months</li>
            </ul>
          </div>
        </div>
        <div>
          <div className={styles.passportWrapper}>
            <Avatar />
          </div>
          <p className={styles.text2}>Upload Passport</p>
        </div>
      </section>
      <section>
        <FormikProvider value={formik}>
          <form className={styles.form}>
            <div className={styles.half}>
              <Field
                as={Input}
                name="Title"
                placeholder="First Name"
                displayInput="text"
                label="First Name"
                asterisk={true}
              />
              <Field
                as={Input}
                name="Title"
                placeholder="Middle Name"
                displayInput="text"
                label="Middle Name"
                asterisk={true}
              />
            </div>
            <div className={styles.half}>
              <Field
                as={Input}
                name="Title"
                placeholder="Last Name"
                displayInput="text"
                label="Last Name"
                asterisk={true}
              />
                 {/* <Field
                as={Input}
                name="Title"
                placeholder="Last Name"
                displayInput="text"
                label="Last Name"
                asterisk={true}
              />
             */}
              <Field
            as={CustomSelect}
            name="MaterialTypeId"
            placeholder="Gender"
            displayInput="text"
            label="Gender"
            asterisk={true}
          >
            {[]}
          </Field>
            </div>
            <div className={styles.half}>
              <Field
                as={Input}
                name="Title"
                placeholder="Marital Status"
                displayInput="text"
                label="Marital Status"
              />
              <Field
                as={Input}
                name="Title"
                placeholder="Religion"
                displayInput="text"
                label="Religion"
                asterisk={true}
              />
            </div>
            <div className={styles.half}>
              <Field
                as={Input}
                name="Title"
                placeholder="Phone No"
                displayInput="text"
                label="Phone No"
                asterisk={true}
              />
              <Field
                as={Input}
                name="Title"
                placeholder="Date Of Birth"
                displayInput="text"
                label="Date Of Birth"
                asterisk={true}
              />
            </div>
            <div className={styles.half}>
              <Field
                as={Input}
                name="Title"
                placeholder="State of Origin"
                displayInput="text"
                label="State of Origin"
                asterisk={true}
              />
              <Field
                as={Input}
                name="Title"
                placeholder="LGA"
                displayInput="text"
                label="LGA"
                asterisk={true}
              />
            </div>
            <Field
              as={Input}
              name="Title"
              placeholder="Email"
              displayInput="text"
              label="Email"
              asterisk={true}
            />
            <Field
              as={Input}
              name="Title"
              placeholder="Address"
              displayInput="text"
              label="Address"
              asterisk={true}
            />

            <div className={styles.half}>
              <Field
                as={Input}
                name="Title"
                placeholder="Country"
                displayInput="text"
                label="Country"
                asterisk={true}
              />
              <Field
                as={Input}
                name="Title"
                placeholder="City"
                displayInput="text"
                label="City"
                asterisk={true}
              />
            </div>
            <div className={styles.half}>
              <Field
                as={Input}
                name="Title"
                placeholder="Zip Code"
                displayInput="text"
                label="Zip Code"
                asterisk={true}
              />
              <Field
                as={Input}
                name="Title"
                placeholder="Disability"
                displayInput="text"
                label="Disability"
                asterisk={true}
              />
            </div>
            <Field
              as={Input}
              name="Title"
              placeholder="Describe in details"
              displayInput="text"
              label="Describe in details"
              asterisk={true}
            />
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
