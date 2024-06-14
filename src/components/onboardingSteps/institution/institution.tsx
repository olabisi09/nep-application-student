import { Input, Upload } from "../../../custom";
import styles from "../styles.module.scss";
import Form from "./form";

import { ReactComponent as PlusIcon } from "../../../assets/+.svg";

const Institution = () => {
  return (
    <>
      <section className={styles.section}>
        <h2>Institution</h2>
        <br />
        <p>Input details of your attained qualifications (if any)</p>
      </section>
      <hr />

      <Form />

      <div className={styles.section}>
        <span className={styles.add}>
          <PlusIcon />
          <p>Add Institution</p>
        </span>

        <div className={styles.uploadContainer}>
          <Upload
            // label="Valid ID Card"
            description={<p>Upload NYSC Certificate *</p>}
            accept="pdf,mp3,wav,ogg"
            allowedFormats={["Upload result"]}
            // onChange={handleMaterialsChange}
            fileName={"materials?.name"}
          />
          {/* {formik.touched.materials && formik.errors.materials ? (
            <div className="error">{`${formik.errors.materials.toString()}`}</div>
          ) : null} */}
        </div>
      </div>
    </>
  );
};

export default Institution;
