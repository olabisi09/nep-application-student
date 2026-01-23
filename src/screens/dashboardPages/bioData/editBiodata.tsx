import { Field, FormikProvider, FormikValues, useFormik } from "formik";
import { ReactComponent as Avatar } from "../../../assets/Group 48095481.svg";
import styles from "./styles.module.scss";
import Button from "../../../custom/button/button";
import Input from "../../../custom/mainInput/input";
import CustomSelect from "../../../custom/select/select";
import Select from "../../../custom/select/select";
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
        <p className={styles.modalParagraph}>
          All fields marked with a (*) are required.
        </p>
        <div className={styles.line}></div>
      </section>
      <section className={styles.section1}>
        <div className={styles.textWrapper}>
          <div className={styles.text1}>Upload your passport photograph </div>
          <div>
            <b>Requirements:</b>
            <ul style={{ paddingLeft: "2rem" }}>
              <li>Picture must be Clear</li>
              <li>Must be on a white background</li>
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
          <form>
            <div className={styles.half}>
              <Input
                name="FirstName"
                label="First Name"
                placeholder="First Name"
                asterisk={true}
              />
              <Input
                name="MiddleName"
                label="Middle Name"
                placeholder="Middle Name"
                asterisk={true}
              />
            </div>

            <div className={styles.half}>
              <Input
                name="LastName"
                label="Last Name"
                placeholder="Last Name"
                asterisk={true}
              />
              <Select name="Gender" label="Gender" asterisk={true} />
            </div>

            <div className={styles.half}>
              <Input
                name="MaritalStatus"
                label="Marital Status"
                placeholder="Marital Status"
              />
              <Select name="Religion" label="Religion" asterisk={true} />
            </div>

            <div className={styles.half}>
              <Input
                name="PhoneNo"
                label="Phone No"
                placeholder="Phone No"
                asterisk={true}
              />
              <Input
                name="Date Of Birth"
                placeholder="Date Of Birth"
                label="Date Of Birth"
                asterisk={true}
              />
            </div>

            <div className={styles.half}>
              <Select
                name="StateOfOrigin"
                label="State of Origin"
                asterisk={true}
              />
              <Select name="LGA" label="LGA" asterisk={true} />
            </div>
            <Input
              name="Email"
              placeholder="Email"
              label="Email"
              asterisk={true}
            />
            <Input
              type="textarea"
              name="Address"
              label="Address"
              placeholder="Address"
              asterisk={true}
            />

            <div className={styles.half}>
              <Input
                name="Country"
                placeholder="Country"
                label="Country"
                asterisk={true}
              />
              <Input
                name="City"
                label="City"
                placeholder="City"
                asterisk={true}
              />
            </div>
            <div className={styles.half}>
              <Input
                name="ZipCode"
                placeholder="Zip Code"
                label="Zip Code"
                asterisk={true}
              />
              <Select name="Disability" label="Disability" asterisk={true} />
            </div>
            <Input
              type="textarea"
              name="Describe in details"
              label="Describe in details"
              placeholder="Describe in details"
              asterisk={true}
            />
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
