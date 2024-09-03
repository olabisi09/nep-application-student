import { useAtom, useAtomValue } from "jotai";
import { FormikValues } from "formik";

import styles from "../styles.module.scss";
import { WorkHistoryAtom } from "../../../state";

import { ReactComponent as TrashIcon } from "../../../assets/trash.svg";
import { ReactComponent as EditIcon } from "../../../assets/pencil-paper.svg";
import { userAtom } from "../../../utils/store";
import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { App, Spin } from "antd";
import { createUpdateWorkHistory, getWorkHistoryByApplicantId } from "../request";
import { format } from "date-fns";
import WorkHistoryForm from "./form";

const WorkHistory = () => {
  const [workHistory, setWorkHistory] = useAtom(WorkHistoryAtom);
  const user = useAtomValue(userAtom);
  // const [institution, setInstitution] = useAtom(institutionAtom);

  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [activeWorkHistoryId, setActiveWorkHistoryId] = useState(0);

  const queryClient = useQueryClient();

  const { notification } = App.useApp();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["get-work-history"],
    queryFn: () => getWorkHistoryByApplicantId(user?.applicantId),
  });

  const institutionData = useMemo(() => {
    return data?.data ?? [];
  }, [data?.data]);

  const [formVisible, setFormVisible] = useState(institutionData.length === 0);

  useEffect(() => {
    if (institutionData?.length === 0) {
      setFormVisible(true);
    }
  }, [institutionData]);

  const createUpdateWorkHistoryMutation = useMutation({
    mutationFn: createUpdateWorkHistory,
  });

  const formatDate = (date: string) => {
    const convertToDateObject = new Date(date);
    const formattedDate = format(convertToDateObject, "yyyy-MM-dd");

    return formattedDate;
  };

  const institution = institutionData?.map((item) => {
    return {
      institution: item?.institutionName,
      discipline: item?.discipline,
      grade: item?.cgpa,
      startDate: formatDate(item?.startDate),
      endDate: formatDate(item?.endDate),
      upload: null,
    };
  });

  // const handleAddInstitution = (values: Institution) => {
  //   const updatedInstitutions: Institution[] = [...institution];
  //   if (editIndex !== null) {
  //     updatedInstitutions[editIndex] = values;
  //   } else {
  //     updatedInstitutions.push(values);
  //   }

  //   setInstitution(updatedInstitutions);
  //   setFormVisible(false);
  //   setEditIndex(null);
  // };

  const handleCreateUpdateWorkHistory = async (values: FormikValues) => {
    const formData = new FormData();

    formData.append("Id", activeWorkHistoryId.toString());
    formData.append("ApplicantId", user.applicantId);
    formData.append("CompanyName", values.company);
    formData.append("Position", values.position);
    formData.append("IsCurrentJob", values.currentJob);
    formData.append("StartDate", values.startDate);
    formData.append("EndDate", values.endDate);
    if (values.upload) {
      formData.append("Emplyment", values.upload);
    }

    try {
      await createUpdateWorkHistoryMutation.mutateAsync(formData, {
        onSuccess: (data) => {
          notification.success({
            message: "Success",
            description: data?.message,
          });

          queryClient.refetchQueries({ queryKey: ["get-work-history"]})
          // handleAddInstitution(values);
        },
      });
    } catch (error: any) {
      notification.error({
        message: "Error",
        description: error?.response?.data?.message,
      });
    }
  };

  const handleEdit = (index: number, id: number) => {
    setEditIndex((prevIndex) => (prevIndex === index ? null : index));
    setActiveWorkHistoryId(id);
    setFormVisible(false);
  };

  const handleAddMore = () => {
    setFormVisible(true);
    setEditIndex(null);
    setActiveWorkHistoryId(0);
  };

  if (isLoading) {
    return <Spin size="large" />;
  }


  return (
    <>
      <section className={styles.section}>
        <h2>Work History</h2>
        <p>All fields marked with a (*) are required.</p>
      </section>

      <hr />
      <div className={styles.section}>
        {workHistory?.length > 0 &&
          workHistory?.map((x) => (
            <section key={x.company} className="space-between">
              <div>
                <h5>{x.company}</h5>
                <small>
                  {x.startDate} - {x.endDate}
                </small>
              </div>

              <div className="small-gap">
                <button type="button" className={styles.transparentBtn}>
                  <EditIcon />
                </button>

                <button type="button" className={styles.transparentBtn}>
                  <TrashIcon />
                </button>
              </div>
            </section>
          ))}
        <br />

        {formVisible && (
          <WorkHistoryForm
            editIndex={editIndex}
            institution={institution}
            buttonText="Create"
            isLoading={createUpdateWorkHistoryMutation?.isPending}
            onSubmit={handleCreateUpdateWorkHistory}
          />
        )}

        <button
          onClick={handleAddMore}
          className={styles.addQualification}
        >
          <div>
            <span>+</span>
          </div>

          <span>
            <b>Add Work</b>
          </span>
        </button>
      </div>
    </>
  );
};

export default WorkHistory;
