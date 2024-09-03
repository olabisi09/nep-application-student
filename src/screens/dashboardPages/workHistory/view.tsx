import Button from "../../../custom/button/button";
import { ReactComponent as Edit } from "../../../assets/Edit.svg";
import { ReactComponent as Document } from "../../../assets/Group (5).svg";
import { ReactComponent as DownloadPdf } from "../../../assets/Export Pdf.svg";
import PageLayout from "../../../layouts/pageLayout/pageLayout";
import styles from "../dashboardPage.module.scss";

const WorkHistoryView = () => {
  return (
    <PageLayout
      heading="Work History"
      headerActions={
        <>
          <Button iconBefore={<Edit />} text="Edit" />
          <Button
            iconBefore={<DownloadPdf />}
            text="Download"
            bgColor="#CE9938"
          />
        </>
      }
    >
      <section className={styles?.section}>
        <p>Company: Cyberspace Limited</p>
        <p>Position: Manager</p>
        <p>Start Date: 05/04/2018 </p>
        <p>End date: 05/04/2022 </p>
      </section>

      <section className={styles.textTable}>
        <div className={styles.textRow}>
          <div className={styles.textCell}>
            <p className={styles.title}>Transcript </p>
            <Document className={styles.doc} />
            <p className={styles.doc}>Doc.pdf</p>
            <p className={styles.size}>911kb</p>
          </div>
          <div className={styles.textCell}>
            <p className={styles.title}>NYSC </p>
            <Document className={styles.doc} />
            <p className={styles.doc}>Doc.pdf</p>
            <p className={styles.size}>911kb</p>
          </div>
        </div>

        
      </section>
    </PageLayout>
  );
};

export default WorkHistoryView;
