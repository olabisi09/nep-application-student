import { Field, FormikProvider, FormikValues, useFormik } from "formik";
import { ReactComponent as Plus } from "../../assets/+.svg";
import styles from "./styles.module.scss";
import Button from "../../custom/button/button";
import Input from "../../custom/mainInput/input";
import Checkbox from "../../custom/checkbox/checkbox";
import Upload from "../../custom/upload/upload";
import { useState } from "react";

const AddForm = () => {
  const formik = useFormik<FormikValues>({
    initialValues: {
      Company: "",
      Position: "",
      StartDate: "",
      EndDate: "",
   
    },
    onSubmit: (data, { resetForm }) => {},
    // validationSchema: validationRules,
  });

  return (
    <section style={{ marginBlockEnd: "4rem" }}>
      <FormikProvider value={formik}>
        <form>
          <Input name="Company" placeholder="Company" label="Company" />
          <Field name="isChecked" as={Checkbox} label="Current Job" />

          <Input name="Position" placeholder="Position " label="Position" />

          <div className={styles.half}>
            <Input name="StartDate" placeholder="Start Date" label="Start Date" />
            <Input name="EndDate" placeholder="End Date" label="End Date" />
          </div>
          <>
            <Upload
              // label="Valid ID Card"
              description={<p>Evidence of Employment</p>}
              accept="pdf,mp3,wav,ogg"
              allowedFormats={["Upload evidence"]}
              // onChange={handleMaterialsChange}
              fileName={"materials?.name"}
            />
            {formik.touched.materials && formik.errors.materials ? (
              <div className="error">{`${formik.errors.materials.toString()}`}</div>
            ) : null}
          </>
        </form>
      </FormikProvider>
    </section>
  );
};
export default AddForm;
