import { FormikValues, useFormikContext } from "formik";
import { ReactComponent as Trash } from "../../assets/trash.svg";
import { ReactComponent as Edit } from "../../assets/pencil-paper.svg";
import { Input } from "../../custom";
import Upload from "../../custom/upload/upload";
import styles from "./styles.module.scss";
import { useState } from "react";
import { Table } from "antd";
import { useAtom } from "jotai";
import { qualificationAtom } from "../../state";
import { fileToBinaryString } from "../../utils/fileToBinary";

interface Subject {
  subject: string;
  grade: string;
}

const Qualification = () => {
  const [qualification, setQualification] = useAtom(qualificationAtom);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [subjectToEdit, setSubjectToEdit] = useState<Subject>({
    subject: "",
    grade: "",
  });
  const [qualificationToEdit, setQualificationToEdit] = useState<Qualification>(
    {
      qualificationType: "",
      examNumber: "",
      subjects: [],
      certificate: "",
    }
  );
  const [isEditingQualification, setIsEditingQualification] = useState(false);
  const [isEditingSubject, setIsEditingSubject] = useState(false);
  const [file, setFile] = useState<string>("");
  const { values, setFieldValue } = useFormikContext<FormikValues>();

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
      render: (_: string, record: Subject) => (
        <div className="small-gap">
          <button
            type="button"
            onClick={() => {
              setIsEditingSubject(true);
              setSubjectToEdit(record);
              setFieldValue("subject", record?.subject);
              setFieldValue("grade", record?.grade);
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

  const handleAddSubject = () => {
    const hasValue = !!values.subject && !!values.grade;
    const alreadyExists = subjects?.some((x) => x.subject === values.subject);
    if (hasValue && !alreadyExists) {
      if (isEditingSubject) {
        let index = subjects?.findIndex(
          (x) =>
            x.subject === subjectToEdit?.subject &&
            x.grade === subjectToEdit?.grade
        );
        if (index !== -1) {
          subjects[index].subject = values.subject;
          subjects[index].grade = values.grade;
        }
        setIsEditingSubject(false);
      } else {
        setSubjects([
          ...subjects,
          {
            subject: values.subject,
            grade: values.grade,
          },
        ]);
        setFieldValue("subject", "");
        setFieldValue("grade", "");
      }
    }
  };

  const handleAddQualification = () => {
    if (isEditingQualification) {
      let index = qualification?.findIndex(
        (x) =>
          x.qualificationType === qualificationToEdit?.qualificationType &&
          x.examNumber === qualificationToEdit?.examNumber
      );
      if (index !== -1) {
        setQualification((prev) => {
          prev[index].qualificationType = values.qualificationType;
          prev[index].examNumber = values.examNumber;
          prev[index].subjects = subjects;
          return prev;
        });
        setFieldValue("qualificationType", "");
        setFieldValue("examNumber", "");
        setFieldValue("subject", "");
        setFieldValue("grade", "");
        setIsEditingQualification(false);
      }
    } else {
      setQualification((prev) => [
        ...prev,
        {
          qualificationType: values.qualificationType,
          examNumber: values.examNumber,
          subjects: subjects,
          certificate: file,
        },
      ]);
      setFieldValue("qualificationType", "");
      setFieldValue("examNumber", "");
      setFieldValue("subject", "");
      setFieldValue("grade", "");
      setSubjects([]);
    }
  };

  const handleEditQualification = (record: Qualification) => {
    setIsEditingQualification(true);
    setQualificationToEdit(record);
    setFieldValue("qualificationType", record?.qualificationType);
    setFieldValue("examNumber", record?.examNumber);
    setSubjects(record?.subjects);
  };

  const handleDeleteQualification = (record: Qualification) => {
    setQualification(
      qualification?.filter(
        (x) => x.qualificationType !== record.qualificationType
      )
    );
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const binaryString = await fileToBinaryString(file);
        setFile(binaryString);
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <>
      <section className={styles.section}>
        <h2>Qualifications</h2>
        <br />
        <p>Input details of your attained qualifications (if any)</p>
      </section>
      <hr />
      <div className={styles.section}>
        {qualification?.length > 0 &&
          qualification?.map((x) => (
            <section key={x.examNumber} className="space-between">
              <div>
                <h5>{x.qualificationType}</h5>
                <small>{x.examNumber}</small>
              </div>
              <div className="small-gap">
                <button
                  onClick={() => handleEditQualification(x)}
                  type="button"
                  className={styles.transparentBtn}
                >
                  <Edit />
                </button>
                <button
                  onClick={() => handleDeleteQualification(x)}
                  type="button"
                  className={styles.transparentBtn}
                >
                  <Trash />
                </button>
              </div>
            </section>
          ))}
        <br />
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
        </section>
        <button
          type="button"
          onClick={handleAddSubject}
          className={styles.addSubject}
        >
          <span>+</span>
          <span>{isEditingSubject ? "Save" : "Add"} Subject</span>
        </button>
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
        <Upload
          onChange={handleFileChange}
          name="upload"
          label="Upload Certificate"
        />
        <br />
        <button
          onClick={handleAddQualification}
          type="button"
          className={styles.addQualification}
        >
          <div>
            <span>+</span>
          </div>
          <span>
            <b>
              {isEditingQualification ? "Save Changes" : "Add Qualification"}
            </b>
          </span>
        </button>
      </div>
    </>
  );
};

export default Qualification;
