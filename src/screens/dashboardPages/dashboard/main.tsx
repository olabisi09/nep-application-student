import { useQuery } from "@tanstack/react-query";
import PageLayout from "../../../layouts/pageLayout/pageLayout";
import styles from "./styles.module.scss";
import { getDashboardStatus } from "../../../utils/request";
import { useAtomValue } from "jotai";
import { userAtom } from "../../../utils/store";
import { Spin } from "antd";
import ProgramInfo from "../../../components/programInfo";

const Dashboard = () => {
  const user = useAtomValue(userAtom);

  const { data, isLoading } = useQuery({
    queryKey: ["dashboard-status"],
    queryFn: () => getDashboardStatus(user?.applicantId ?? ""),
  });

  const dashboardData = data?.data ?? ({} as DashboardStatus);

  const getStatus = (status: boolean) => {
    if (status) {
      return "Completed";
    } else {
      return "Pending";
    }
  };

  const displayStyle = (status: boolean | null) => {
    if (status === true) {
      return styles.completed;
    } else if (status === null) {
      return styles.pending;
    } else {
      return styles.rejected;
    }
  };

  const getAdmissionStatus = () => {
    if (dashboardData?.isAdmitted) {
      return "Admitted";
    }
    if (!dashboardData?.isAdmitted && dashboardData?.canAcceptAdmission) {
      return "Not Admitted";
    }
    return "Pending";
  };

  if (isLoading) {
    return <Spin size="large" />;
  }

  return (
    <>
      <PageLayout heading="Dashboard">
        <ProgramInfo className={styles.rectangle} />
        <br />
        <div className={styles.rectangle}>
          <p>Bio-data</p>
          <p className={displayStyle(dashboardData?.isPersonalInfoSubmitted)}>
            {getStatus(dashboardData?.isPersonalInfoSubmitted)}
          </p>
        </div>

        {user && user.programType?.toLowerCase()?.includes("msc") && (
          <div className={styles.rectangle}>
            <p>Institution</p>
            <p className={displayStyle(dashboardData?.isInstitutionSubmitted)}>
              {getStatus(dashboardData?.isInstitutionSubmitted)}
            </p>
          </div>
        )}

        {user && user?.programType?.toLowerCase()?.includes("bsc") && (
          <div className={styles.rectangle}>
            <p>Qualification</p>
            <p
              className={displayStyle(dashboardData?.isQualificationSubmitted)}
            >
              {getStatus(dashboardData?.isQualificationSubmitted)}
            </p>
          </div>
        )}

        <div className={styles.rectangle}>
          <p>Work History</p>
          <p className={displayStyle(dashboardData?.isWorkHistorySubmitted)}>
            {getStatus(dashboardData?.isWorkHistorySubmitted)}
          </p>
        </div>

        <div className={styles.rectangle}>
          <p>Payments</p>
          <p className={styles.completed}>Completed</p>
        </div>

        <div className={styles.rectangle}>
          <p>Admission Status</p>
          <p className={displayStyle(dashboardData?.isAdmitted)}>
            {getAdmissionStatus()}
          </p>
        </div>
      </PageLayout>
    </>
  );
};
export default Dashboard;
