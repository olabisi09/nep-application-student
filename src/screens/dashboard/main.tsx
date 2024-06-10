import styles from "./styles.module.scss";

const Dashboard = () => {
  return (
    <main>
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
    </main>
  );
};
export default Dashboard;
