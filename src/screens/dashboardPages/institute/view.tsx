import Button from "../../../custom/button/button";
import { ReactComponent as Add } from "../../../assets/Plus Math.svg";
import { ReactComponent as Edit } from "../../../assets/Edit.svg";
import { ReactComponent as Back } from "../../../assets/Left.svg";
import { ReactComponent as Delete } from "../../../assets/Delete.svg";
import { ReactComponent as Print } from "../../../assets/Print.svg";
import { ReactComponent as DownloadPdf } from "../../../assets/Export Pdf.svg";
import { ReactComponent as Document } from "../../../assets/Group (5).svg";
import styles from "../dashboardPage.module.scss";
import PageLayout from "../../../layouts/pageLayout/pageLayout";

const Institute = () => {
  return (
    <PageLayout
      heading="Institution"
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
        <p>Qualification Type: WAEC </p>
        <p>Exam Number: 783984874 </p>
        <p>Year(start date):  05/04/2018 </p>
        <p>Year(End date):  05/04/2022</p>
        <p>Grade: 3.4/5.0</p>

    
      </section>
      <section className={styles.docTable}>
        <div className={styles.docRow}>
          <div className={styles.docCell}>
            <p className={styles.title}>Transcript </p>
            <Document className={styles.doc} />
            <p className={styles.doc}>Doc.pdf</p>
            <p className={styles.size}>911kb</p>
          </div>
         
        </div>

        
      </section>
    </PageLayout>
  );
};

export default Institute;
