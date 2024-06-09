import Button from "../../custom/button/button";
import { ReactComponent as Edit } from "../../assets/Edit.svg";
import { ReactComponent as Document } from "../../assets/Group (5).svg";
import { ReactComponent as DownloadPdf } from "../../assets/Export Pdf.svg";
import PageLayout from "../../layouts/pageLayout/pageLayout";
import styles from "./styles.module.scss";

const QualificationView = () => {
  return (
    <PageLayout
      heading="Qualifications"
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
        <p>Qualification Type: WAEC</p>
        <p>Exam Number: 783984874</p>

        <section className={styles.textTable}>
          <div className={styles.textRow}>
            <p className={styles.textCell}>O’level Result:</p>
            <p className={styles.textCell}>Mathematic</p>
            <p className={styles.textCell}>A1</p>
          </div>
          <div className={styles.textRow}>
            <p className={styles.textCell}></p>
            <p className={styles.textCell}>English</p>
            <p className={styles.textCell}>A1</p>
          </div>
          <div className={styles.textRow}>
            <p className={styles.textCell}></p>
            <p className={styles.textCell}>Accounting</p>
            <p className={styles.textCell}>A1</p>
          </div>
          <div className={styles.textRow}>
            <p className={styles.textCell}></p>
            <p className={styles.textCell}>Civic Education</p>
            <p className={styles.textCell}>A1</p>
          </div>
          <div className={styles.textRow}>
            <p className={styles.textCell}></p>
            <p className={styles.textCell}>Vocational Studies</p>
            <p className={styles.textCell}>A1</p>
          </div>

        </section>
    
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

export default QualificationView;
