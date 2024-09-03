import { ReactComponent as Trash } from "../../../assets/trash.svg";
import { ReactComponent as Edit } from "../../../assets/pencil-paper.svg";
import styles from "../styles.module.scss";
import { useAtom, useAtomValue } from "jotai";
import { institutionAtom } from "../../../state";
import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createUpdateInstitution,
  getInstitutionByApplicantId,
} from "../request";
import { userAtom } from "../../../utils/store";
import { App, Spin } from "antd";
import InstitutionForm from "./form";
import { format } from "date-fns";

const Institution = () => {
  const user = useAtomValue(userAtom);
  // const [institution, setInstitution] = useAtom(institutionAtom);

  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [activeInstitutionId, setActiveInstitutionId] = useState(0);

  const queryClient = useQueryClient();

  const { notification } = App.useApp();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["get-institution"],
    queryFn: () => getInstitutionByApplicantId(user?.applicantId),
  });

  const institutionData = useMemo(() => {
    return data?.data ?? [];
  }, [data?.data]);

  const [formVisible, setFormVisible] = useState(institutionData.length === 0);
  const [editFormVisible, setEditFormVisible] = useState(
    institutionData?.length === 0
  );

  useEffect(() => {
    if (institutionData?.length === 0) {
      setFormVisible(true);
    }
  }, [institutionData]);

  const createUpdateInstitutionMutation = useMutation({
    mutationFn: createUpdateInstitution,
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

  const handleCreateUpdateInstitution = async (values: Institution) => {
    const formData = new FormData();

    formData.append("Id", activeInstitutionId.toString());
    formData.append("ApplicantId", user.applicantId);
    formData.append("InstitutionName", values.institution);
    formData.append("Discipline", values.discipline);
    formData.append("CGPA", values.grade);
    formData.append("StartDate", values.startDate);
    formData.append("EndDate", values.endDate);
    if (values.upload) {
      formData.append("Certificate", values.upload);
    }

    try {
      await createUpdateInstitutionMutation.mutateAsync(formData, {
        onSuccess: (data) => {
          notification.success({
            message: "Success",
            description: data?.message,
          });

          queryClient.refetchQueries({ queryKey: ["get-institution"]})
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
    setActiveInstitutionId(id);
    setEditFormVisible((prevState) => !prevState);
    setFormVisible(false);
  };

  const handleAddMore = () => {
    setFormVisible(true);
    setEditIndex(null);
    setActiveInstitutionId(0);
  };

  if (isLoading) {
    return <Spin size="large" />;
  }

  return (
    <>
      <section className={styles.headerSection}>
        <h2>Institutions</h2>
        <br />
        <p>Input details of your attended institutions (if any)</p>
      </section>

      <hr />
      <div className={styles.section}>
        {institutionData?.map((item, index) => (
          <div key={item?.id}>
            <section className="space-between">
              <div>
                <h5>{item?.institutionName}</h5>
                <small>
                  {formatDate(item?.startDate)} - {formatDate(item?.endDate)}
                </small>
              </div>

              <div className="small-gap">
                <button
                  type="button"
                  className={styles.transparentBtn}
                  onClick={() => handleEdit(index, item?.id)}
                >
                  <Edit />
                </button>

                <button type="button" className={styles.transparentBtn}>
                  <Trash />
                </button>
              </div>
            </section>

            {editIndex === index && (
              <InstitutionForm
                editIndex={editIndex}
                institution={institution}
                buttonText="Update"
                certificateUrl={item?.certificateUrl}
                isLoading={createUpdateInstitutionMutation?.isPending}
                onSubmit={handleCreateUpdateInstitution}
              />
            )}
          </div>
        ))}

        <hr />

        {formVisible && (
          <InstitutionForm
            editIndex={editIndex}
            institution={institution}
            buttonText="Create"
            isLoading={createUpdateInstitutionMutation?.isPending}
            onSubmit={handleCreateUpdateInstitution}
          />
        )}

        {!formVisible && (
          <button onClick={handleAddMore} className={styles.addQualification}>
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
