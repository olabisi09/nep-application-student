import { Form, Formik, FormikValues } from "formik";
import { Button, CheckBox, Input, Upload } from "../../../custom";
import styles from "../styles.module.scss";
import { FC, useEffect, useState } from "react";
import { ReactComponent as Image } from "../../../assets/image.svg";

interface ComponentProps {
  editIndex: number | null;
  institution: Institution[];
  isLoading: boolean;
  buttonText: string;
  certificateUrl?: string;
  onSubmit: (values: FormikValues) => void;
}

const WorkHistoryForm: FC<ComponentProps> = ({
  buttonText,
  certificateUrl,
  editIndex,
  institution,
  isLoading,
  onSubmit,
}) => {
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    setImageUrl(certificateUrl ?? "");
  }, [certificateUrl]);

  const handleRemoveImageUrl = () => {
    setImageUrl("");
  };

  return (
    <Formik
      initialValues={{
        company: "",
        position: "",
        currentJob: "",
        startDate: "",
        endDate: "",
        upload: File,
      }}
      onSubmit={(values) => {
        onSubmit(values);
      }}
    >
      {({ setFieldValue, values }) => {
        console.log(values);
        
        return (
          <Form>
            <div>
              <Input
                name="company"
                label="Company"
                placeholder="Enter company"
              />
              <div className={styles.checkbox}>
                <CheckBox name="currentJob" label="Current Job" />
              </div>
            </div>

            <br />

            <Input
              name="position"
              label="Position"
              placeholder="Enter position"
            />

            <br />

            <section className={styles.grid}>
              <Input
                type="date"
                name="startDate"
                label="Start Date"
                placeholder="Enter date"
              />
              <Input type="date" name="endDate" label="End Date" placeholder="Enter date" />
            </section>

            <br />

            {certificateUrl ? (
              <div className="small-gap">
                <Image />
                <span>{imageUrl}</span>
                <Button
                  onClick={handleRemoveImageUrl}
                  text="x"
                  className={styles.cancel}
                />
              </div>
            ) : (
              <Upload
                name="upload"
                label="Evidence of payment"
                fileName={values.upload ? values.upload.name : ""}
                onChange={(e) => {
                  const file = e.target.files;
                  if (file) {
                    setFieldValue("upload", file[0]);
                  }
                }}
              />
            )}

            <br />

            <div className={styles.buttonWrapper}>
              <Button
                type="submit"
                text={buttonText}
                isLoading={isLoading}
                className={styles.buttonSize}
              />
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

export default WorkHistoryForm;
