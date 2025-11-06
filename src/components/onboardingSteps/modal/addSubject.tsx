import { App, Spin } from "antd";
import { Form, Formik, FormikValues } from "formik";
import { useMutation, useQueries, useQueryClient } from "@tanstack/react-query";

import { Button, Select } from "../../../custom";
import {
  CreateUpdateSubject,
  getGrades,
  getSubjects,
} from "../../../utils/request";

import styles from "../styles.module.scss";
import { useAtomValue } from "jotai";
import { userAtom } from "../../../utils/store";
import { FC } from "react";

interface ComponentProps {
  onClose: () => void;
  record: SubjectByApplicant;
}

const AddSubject: FC<ComponentProps> = ({ onClose, record }) => {
  const user = useAtomValue(userAtom);
  const { notification } = App.useApp();
  const queryClient = useQueryClient();

  const queries = useQueries({
    queries: [
      { queryKey: ["get-all-subject"], queryFn: getSubjects },
      { queryKey: ["get-all-grades"], queryFn: getGrades },
    ],
  });

  const [subjectQuery, gradeQuery] = queries;

  const {
    data: subjectData,
    isLoading: isSubjectLoading,
    isError: isSubjectError,
    error: subjectError,
  } = subjectQuery;

  const {
    data: gradeData,
    isLoading: isGradeLoading,
    isError: isGradeError,
    error: gradeError,
  } = gradeQuery;

  const subjects = subjectData?.data ?? [];
  const grades = gradeData?.data ?? [];

  const subjectOptions = subjects?.map((item) => {
    if (isSubjectLoading) {
      return <option value="">{<Spin size="small" />}</option>;
    } else if (isSubjectError) {
      return <option value="">{subjectError?.message}</option>;
    } else {
      return (
        <option key={item?.id} value={item?.subject}>
          {item?.subject}
        </option>
      );
    }
  });

  const gradeOptions = grades?.map((item) => {
    if (isGradeLoading) {
      return <option value="">{<Spin size="small" />}</option>;
    } else if (isGradeError) {
      return <option value="">{gradeError?.message}</option>;
    } else {
      return (
        <option key={item?.id} value={item?.grade}>
          {item?.grade}
        </option>
      );
    }
  });

  const createUpdateSubjectMutation = useMutation({
    mutationFn: CreateUpdateSubject,
  });

  const createUpdateSubjectHandler = async (values: FormikValues) => {
    const payload: SubjectPayload = {
      id: 0,
      subject: values.subject,
      grade: values.grade,
      activeStatus: true,
      applicantId: user?.applicantId ?? '',
    };

    try {
      await createUpdateSubjectMutation.mutateAsync(payload, {
        onSuccess: (data) => {
          notification.success({
            message: "Success",
            description: data?.message,
          });

          queryClient.invalidateQueries({
            queryKey: ["get-all-subject-by-applicant-id"],
          });
          onClose();
        },
      });
    } catch (error: any) {
      notification.error({
        message: "Error",
        description: error?.message || error?.response?.data?.message,
      });
    }
  };

  console.log(record);
  

  return (
    <Formik
      onSubmit={(values) => {
        createUpdateSubjectHandler(values);
      }}
      initialValues={{
        subject: record?.subject ?? "",
        grade: record?.grade ?? "",
      }}
    >
      {({ handleChange }) => {
        return (
          <Form>
            <section className={styles.formWrapper}>
              <Select
                name="subject"
                label="Subject"
                placeholder="Select subject"
                options={subjectOptions}
                onChange={handleChange}
              />

              <Select
                name="grade"
                label="Grade"
                placeholder="Select grade"
                options={gradeOptions}
                onChange={handleChange}
              />

              <Button
                text="Add"
                isLoading={createUpdateSubjectMutation?.isPending}
                disabled={createUpdateSubjectMutation?.isPending}
              />
            </section>
          </Form>
        );
      }}
    </Formik>
  );
};

export default AddSubject;
