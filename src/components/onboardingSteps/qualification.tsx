import { Form, FormikProvider, FormikValues, useFormik } from "formik";
import { ReactComponent as Trash } from "../../assets/trash.svg";
import { ReactComponent as Edit } from "../../assets/pencil-paper.svg";
import { Input } from "../../custom";
import Upload from "../../custom/upload/upload";
import styles from "./styles.module.scss";
import { useState } from "react";
import { App, Table } from "antd";
import { mixed, object, string } from "yup";
import { useMutation } from "@tanstack/react-query";
import api from "../../utils/api";
import { useAtomValue } from "jotai";
import { userAtom } from "../../utils/store";

interface Subject {
  subject: string;
  grade: string;
}

const Qualification = () => {
  const { notification } = App.useApp();
  const user = useAtomValue(userAtom);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [subjectToEdit, setSubjectToEdit] = useState<Subject>({
    subject: "",
    grade: "",
  });
  const [isEditingSubject, setIsEditingSubject] = useState(false);
  const validationRules = object().shape({
    qualificationType: string().required("Qualification type is required"),
    examNumber: string().required("Exam number is required"),
    subject: subjects.length > 0 ? string() : string().required("Subject is required"),
    grade: subjects.length > 0 ? string() : string().required("Grade is required"),
    certificate: mixed().required('Certificate is required'),
  })

  const createQualificationMutation = useMutation({mutationFn: async (payload: FormData) => {
    return (await api.post('/StudentInfo/StudentInfo/CreateUpdateQualification', payload)) as Response;
  }})

  const formik = useFormik<FormikValues>({
    initialValues: {
      qualificationType: "",
      examNumber: "",
      subjects: [],
      certificate: "",
      subject: "",
      grade: "",
    },
    onSubmit: async (values, {resetForm}) => {
      const payload = new FormData();
      try {
        payload.append("ApplicantId", user?.applicantId)
        payload.append("QualificationType", values.qualificationType);
        payload.append("ExamNumber", values.examNumber);
        if (values.certificate) {
          payload.append("Certificate", values.certificate);
        }
        values.subjects?.forEach((subject: Subject, index: number) => {
          payload.append(`Subjects[${index}].Subject`, subject.subject);
          payload.append(`Subjects[${index}].Grade`, subject.grade);
        })
        payload.append("isDeleted", 'false');
        await createQualificationMutation.mutateAsync(payload, {
          onSuccess: (data) => {
            notification.success({
              message: "Success",
              description: data?.message,
            });
            setSubjects([]);
            resetForm();
          },
        })
      }
      catch (error: any) {
        notification.error({
          message: "Error",
          description: error?.message || error?.response?.data?.message,
        });
      }
    },
    validationSchema: validationRules,
  })

  const columns = [
    {
      title: "#",
      dataIndex: "index",
      render: (_: any, _i: any, index: number) => index + 1,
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
              formik.setFieldValue("subject", record?.subject);
              formik.setFieldValue("grade", record?.grade);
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
    const hasValue = !!formik.values.subject && !!formik.values.grade;
    const alreadyExists = subjects?.some((x) => x.subject === formik.values.subject);
    if (hasValue) {
      if (alreadyExists && !isEditingSubject) {
        notification.error({
          message: "Subject already exists",
        });
      }
      else {
        if (isEditingSubject) {
          let index = subjects?.findIndex(
            (x) =>
              x.subject === subjectToEdit?.subject &&
              x.grade === subjectToEdit?.grade
          );
          if (index !== -1) {
            subjects[index].subject = formik.values.subject;
            subjects[index].grade = formik.values.grade;
          }
          setIsEditingSubject(false);
        } else {
          setSubjects([
            ...subjects,
            {
              subject: formik.values.subject,
              grade: formik.values.grade,
            },
          ]);
          formik.setFieldValue("subject", "");
          formik.setFieldValue("grade", "");
        }
      }
    }
  };

  const handleSubmitForm = () => {
    formik.setFieldValue("subjects", subjects);
    formik.submitForm();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files;
    if (file) {
      formik.setFieldValue('certificate', file[0])
    }
  };

  return (
    <FormikProvider value={formik}>
      <Form>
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
          fileName={formik.values.certificate?.name}
          fileSize={formik.values.certificate?.size}
          onChange={handleFileChange}
          name="upload"
          label="Upload Certificate"
        />
        <br />
        <button
          onClick={handleSubmitForm}
          type="button"
          className={styles.addQualification}
        >
          <div>
            <span>+</span>
          </div>
          <span>
            <b>
            {createQualificationMutation.isPending ? "Adding Qualification..." : "Add Qualification"}
            </b>
          </span>
        </button>
      </div>
      </Form>
    </FormikProvider>
  );
};

export default Qualification;
