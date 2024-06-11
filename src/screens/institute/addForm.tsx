import { Field, FormikProvider, FormikValues, useFormik } from "formik";
import { ReactComponent as Plus } from "../../assets/+.svg";
import styles from "./styles.module.scss";
import Input from "../../custom/mainInput/input";
import Checkbox from "../../custom/checkbox/checkbox";
import Upload from "../../custom/upload/upload";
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
    </section>
  );
};

export default AddForm;

