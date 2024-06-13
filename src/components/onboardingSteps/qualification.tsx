import { FieldArray, FormikValues, useFormikContext } from "formik";
import { ReactComponent as Trash } from "../../assets/trash.svg";
import { ReactComponent as Edit } from "../../assets/pencil-paper.svg";
import { Input } from "../../custom";
import Upload from "../../custom/upload/upload";
import styles from "./styles.module.scss";
import { useState } from "react";
import { Table } from "antd";

interface Subject {
  subject: string;
  grade: string;
}

const Qualification = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [subjectToEdit, setSubjectToEdit] = useState<Subject>({
    subject: "",
    grade: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const { values, setFieldValue } = useFormikContext<FormikValues>();
  const initState = [{ subject: "", grade: "" }];
  const formSubject = values?.subjects[0]?.subject;
  const formGrade = values?.subjects[0]?.grade;

  const columns = [
    {
      title: "#",
      dataIndex: "index",
      render: (_: any, i: any, index: number) => index + 1,
    },
    {
      title: "Subject",
      dataIndex: "subject",
      key: "subject",
    },
    {
      title: "Grade",
      dataIndex: "grade",
      key: "grade",
    },
    {
      title: "",
      dataIndex: "grade",
      key: "grade",
      render: (_: string, record: Subject, index: number) => (
        <div className="small-gap">
          <button
            type="button"
            onClick={() => {
              setIsEditing(true);
              setSubjectToEdit(record);
              setFieldValue("subjects", [
                { subject: record?.subject, grade: record?.grade },
              ]);
            }}
            className={styles.transparentBtn}
          >
            <Edit />
          </button>
          <button
            type="button"
            onClick={() =>
              setSubjects(
                subjects?.filter(
                  (x) =>
                    x.grade !== record?.grade || x.subject !== record?.subject
                )
              )
            }
            className={styles.transparentBtn}
          >
            <Trash />
          </button>
        </div>
      ),
    },
  ];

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
        <FieldArray name="subjects">
          {({ push, remove }) => (
            <section>
              {values?.subjects.map((_: any, index: number) => (
                <section className={styles.grid} key={index}>
                  <Input
                    name={`subjects.${index}.subject`}
                    label="Subject"
                    placeholder="Subject"
                  />
                  <Input
                    name={`subjects.${index}.grade`}
                    label="Grade"
                    placeholder="Enter grade"
                  />
                </section>
              ))}
              <button
                type="button"
                onClick={() => {
                  const hasValue = !!formSubject && !!formGrade;
                  const alreadyExists = subjects?.some(
                    (x) => x.subject === formSubject && x.grade === formGrade
                  );
                  if (hasValue && !alreadyExists) {
                    if (isEditing) {
                      let index = subjects?.findIndex(
                        (x) =>
                          x.subject === subjectToEdit?.subject &&
                          x.grade === subjectToEdit?.grade
                      );
                      if (index !== -1) {
                        subjects[index].subject = formSubject;
                        subjects[index].grade = formGrade;
                      }
                      setIsEditing(false);
                    } else {
                      setSubjects([
                        ...subjects,
                        {
                          subject: values?.subjects[0]?.subject,
                          grade: values?.subjects[0]?.grade,
                        },
                      ]);
                      setFieldValue("subjects", initState);
                    }
                  }
                }}
                className={styles.addSubject}
              >
                <span>+</span>
                <span>{isEditing ? "Save" : "Add"} Subject</span>
              </button>
            </section>
          )}
        </FieldArray>
        <br />
        {subjects?.length > 0 && (
          <Table
            dataSource={subjects}
            columns={columns}
            pagination={false}
            rowKey={(record) => record?.subject}
          />
        )}
        <br />
        <Upload label="Upload Certificate" />
        <br />
        <button className={styles.addSubject}>
          <span>+</span>
          <span>
            <b>Add Qualification</b>
          </span>
        </button>
      </div>
    </>
  );
};

export default Qualification;
