import { Button, Input, Upload } from "../../../custom";
import styles from "../styles.module.scss";

const Form = () => {
  return (
    <div className={styles.formContainer}>
      <Input
        name="institution"
        placeholder="Institution attended"
        label="Institution attended"
      />
      <Input name="discipline" placeholder="Discipline " label="Discipline" />
      <Input name="grade" placeholder="Grade" label="Grade" />
      
      <div className={styles.grid}>
        <Input
          type="date"
          name="startDate"
          placeholder="Start Date"
          label="Start Date"
        />
        <Input
          type="date"
          name="endDate"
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
        {/* {formik.touched.materials && formik.errors.materials ? (
            <div className="error">{`${formik.errors.materials.toString()}`}</div>
          ) : null} */}
      </>

      <div className={styles.buttonWrapper}>
        <div>
          <Button text="SAVE" bgColor="#8DC467" />
          <Button text="EXIT" className={styles.primaryButton} />
        </div>
      </div>
    </div>
  );
};

export default Form;
