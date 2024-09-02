import { Form, Formik } from "formik";
import { ReactComponent as Trash } from "../../../assets/trash.svg";
import { ReactComponent as Edit } from "../../../assets/pencil-paper.svg";
import { Button, Input } from "../../../custom";
import Upload from "../../../custom/upload/upload";
import styles from "../styles.module.scss";
import { useAtom, useAtomValue } from "jotai";
import { institutionAtom } from "../../../state";
import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { createUpdateInstitution } from "../request";
import { userAtom } from "../../../utils/store";
import { App } from "antd";

const Institution = () => {
  const user = useAtomValue(userAtom);
  const [institution, setInstitution] = useAtom(institutionAtom);  

  const [formVisible, setFormVisible] = useState(institution.length === 0);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const { notification } = App.useApp();

  useEffect(() => {
    if (institution.length === 0) {
      setFormVisible(true);
    }
  }, [institution]);

  const createUpdateInstitutionMutation = useMutation({
    mutationFn: createUpdateInstitution,
  });

  const handleAddInstitution = (values: Institution) => {
    const updatedInstitutions: Institution[] = [...institution];
    if (editIndex !== null) {
      updatedInstitutions[editIndex] = values;
    } else {
      updatedInstitutions.push(values);
    }

    setInstitution(updatedInstitutions);
    setFormVisible(false);
    setEditIndex(null);
  };

  const handleCreateUpdateInstitution = async (values: Institution) => {
    const formData = new FormData();

    formData.append("Id", "0");
    formData.append("ApplicantId", user.applicantId);
    formData.append("InstitutionName", values.institution);
    formData.append("Discipline", values.discipline);
    formData.append("CGPA", values.grade);
    formData.append("StartDate", values.startDate);
    formData.append("EndDate", values.endDate);
    if (values.upload) {
      formData.append("Certificate", values.upload);
      formData.append("NyscCertificate", values.upload);
    }

    try {
      await createUpdateInstitutionMutation.mutateAsync(formData, {
        onSuccess: (data) => {
          notification.success({
            message: "Success",
            description: data?.message,
          });

          handleAddInstitution(values);
        },
      });
    } catch (error: any) {
      notification.error({
        message: "Error",
        description: error?.response?.data?.message,
      });
    }
  };

  const handleEdit = (index: number) => {
    setEditIndex(index);
    setFormVisible(prevState => !prevState);
  };

  const handleAddMore = () => {
    setFormVisible(true);
    setEditIndex(null);
  }

  return (
    <>
      <section className={styles.section}>
        <h2>Institutions</h2>
        <br />
        <p>Input details of your attended institutions (if any)</p>
      </section>

      <hr />
      <div className={styles.section}>
        {institution?.length > 0 &&
          institution?.map((x, index) => (
            <section key={x.institution} className="space-between">
              <div>
                <h5>{x.institution}</h5>
                <small>
                  {x.startDate} - {x.endDate}
                </small>
              </div>
              <div className="small-gap">
                <button
                  type="button"
                  className={styles.transparentBtn}
                  onClick={() => handleEdit(index)}
                >
                  <Edit />
                </button>
                <button type="button" className={styles.transparentBtn}>
                  <Trash />
                </button>
              </div>
            </section>
          ))}
        <br />

        {formVisible && (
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
              handleCreateUpdateInstitution(values);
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
                    isLoading={createUpdateInstitutionMutation.isPending}
                  />
                </Form>
              );
            }}
          </Formik>
        )}

        {!formVisible && (
          <button
            onClick={handleAddMore}
            className={styles.addQualification}
          >
            <div>
              <span>+</span>
            </div>

            <span>
              <b>Add Institution</b>
            </span>
          </button>
        )}
      </div>
    </>
  );
};

export default Institution;
