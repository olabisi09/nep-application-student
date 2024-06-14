import PageLayout from "../../../layouts/pageLayout/pageLayout";
import styles from "./styles.module.scss";

const Dashboard = () => {
  return (
    <>
      <PageLayout
        heading="Dashboard">
        <div className={styles.rectangle}>
          <p>Bio-data</p>
          <p className={styles.pending}>Pending</p>
        </div>
        <div className={styles.rectangle}>
          <p>Institution</p>
          <p className={styles.completed}>Completed</p>
        </div>
        <div className={styles.rectangle}>
          <p>Work History</p>
          <p className={styles.pending}>Pending</p>
        </div>
        <div className={styles.rectangle}>
          <p>Payments</p>
          <p className={styles.completed}>Completed</p>
        </div>
      </PageLayout>
    </>
  );
};
export default Dashboard;
