import { Input, Select } from "../../custom";
import styles from "./styles.module.scss";

const Qualification = () => {
  return (
    <>
      <section className={styles.section}>
        <h2>Qualifications</h2>
        <br />
        <p>Input details of your attained qualifications (if any)</p>
      </section>
      <hr />
      <div className={styles.section}>
        <Input
          name="qualificationType"
          label="Qualification Type"
          placeholder="Enter qualification"
        />
        <Input
          name="examNumber"
          label="Exam Number"
          placeholder="Enter exam number"
        />
        <section className={styles.grid}>
          <Input name="subject" label="Subject" placeholder="Subject" />
          <Input name="grade" label="Grade" placeholder="Enter grade" />
          <Input name="lastName" label="Last Name" placeholder="Last name" />
          <Select
            name="gender"
            label="Gender"
            placeholder="Gender"
            options={
              <>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </>
            }
          />
        </section>
      </div>
    </>
  );
};

export default Qualification;
