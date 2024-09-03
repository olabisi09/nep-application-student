import { Field, FormikProvider, FormikValues, useFormik } from "formik";
import { ReactComponent as Plus } from "../../../assets/+.svg";
import styles from "../dashboardPage.module.scss";
import Input from "../../../custom/mainInput/input";
import Checkbox from "../../../custom/checkbox/checkbox";
import Upload from "../../../custom/upload/upload";
import { useEffect } from "react";
interface FormData {
  Company: string;
  Position: string;
  StartDate: string;
  EndDate: string;
  isChecked: boolean;
}

interface Form {
  id: number;
  formData: FormData;
}

interface AddFormProps {
  formData: FormData;
  updateFormData: (id: number, data: FormData) => void;
  id: number;
}

const AddForm: React.FC<AddFormProps> = ({ formData, updateFormData, id }) => {
  const formik = useFormik<FormikValues>({
    initialValues: formData,
    onSubmit: (data, { resetForm }) => {},
    // validationSchema: validationRules,
  });

  useEffect(() => {
    updateFormData(id, formik.values as FormData);
  }, [formik.values]);

  return (
    <section style={{ marginBlockEnd: "4rem" }}>
      <FormikProvider value={formik}>
        <form>
          <Input name="Company" placeholder="Company" label="Company" />
          <>
            <Field name="isChecked" as={Checkbox} label="Current Job" />
          </>
          {/* <span style={{ display: "flex" }}>
              <Field name="isChecked" as={Checkbox} label="Current Job" /> */}

          {/* <label>
                I agree to the above{" "}
                <span style={{ color: "red" }}>Terms and Conditions</span>
              </label> */}
          {/* </span> */}
          <Input name="Position" placeholder="Position " label="Position" />
          <div className={styles.half}>
            <Input
              name="StartDate"
              placeholder="Start Date"
              label="Start Date"
            />
            <Input name="EndDate" placeholder="End Date" label="End Date" />
          </div>

          <>
            <Upload name="upload" label="Evidence of Employment*" />
          </>
        </form>
      </FormikProvider>
    </section>
  );
};

export default AddForm;
