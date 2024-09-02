import { Form, Formik } from "formik";
import { Button, Input, Upload } from "../../../custom";
import styles from "../styles.module.scss";
import { FC } from "react";

interface ComponentProps {
  editIndex: number;
  institution: Institution[];
  isLoading: boolean;
  onSubmit: (values: Institution) => void
}

const InstitutionForm: FC<ComponentProps> = ({ editIndex, institution, isLoading, onSubmit }) => {
  return (
    <Formik<Institution>
      initialValues={
        editIndex !== null
          ? institution[editIndex]
          : {
              institution: "Jimi" ?? "",
              discipline: "",
              grade: "",
              startDate: "",
              endDate: "",
              upload: null,
            }
      }
      onSubmit={(values) => {
        onSubmit(values);
      }}
    >
      {({ setFieldValue, values }) => {
        console.log(values);

        return (
          <Form>
            <Input
              name="institution"
              label="Institution attended"
              placeholder="Enter institution"
            />
            <Input
              name="discipline"
              label="Discipline"
              placeholder="Enter discipline"
            />
            <Input name="grade" label="CGPA" placeholder="Enter CGPA" />

            <section className={styles.grid}>
              <Input
                name="startDate"
                type="date"
                label="Start Date"
                placeholder="Enter date"
              />
              <Input
                name="endDate"
                type="date"
                label="End Date"
                placeholder="Enter date"
              />
            </section>

            <br />
            <Upload
              name="upload"
              label="Upload Certificate"
              fileName={values.upload ? values.upload.name : ""}
              onChange={(e) => {
                const file = e.target.files;
                if (file) {
                  setFieldValue("upload", file[0]);
                }
              }}
            />
            <br />

            <Button
              type="submit"
              text={editIndex !== null ? "Update" : "Create"}
              isLoading={isLoading}
            />
          </Form>
        );
      }}
    </Formik>
  );
};

export default InstitutionForm;
