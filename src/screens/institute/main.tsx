import Button from "../../custom/button/button";
import { ReactComponent as Add } from "../../assets/Plus Math.svg";
import { ReactComponent as Edit } from "../../assets/Edit.svg";
import { ReactComponent as Back } from "../../assets/Left.svg";
import { ReactComponent as Delete } from "../../assets/Delete.svg";
import { ReactComponent as Print } from "../../assets/Print.svg";
import { ReactComponent as DownloadPdf } from "../../assets/Export Pdf.svg";
import styles from "./styles.module.scss";
import PageLayout from "../../layouts/pageLayout/pageLayout";

const Institute = () => {
  return (
    <PageLayout
      heading="Institution"
      paragraph="Deeper Life Secondary School"
      headerActions={
        <>
          <Button iconBefore={<Back />} text="Back" />

          <Button iconBefore={<Add />} text="Add" />
          <Button iconBefore={<Delete />} text="Delete" bgColor="#F44336" />
        </>
      }
      footerActions={
        <>
          <Button iconBefore={<Print />} text="Print" />
          <Button iconBefore={<DownloadPdf />} text="Download pdf" />
        </>
      }
    >
      <section className={styles?.para}>
        <p>Institution Attended: Deeper Life High School </p>
        <p>Discipline: Social Science </p>
        <p>Year(start date): 05/04/2018 </p>
        <p>Year(End date): 05/04/2022 </p>
        <p>Grade: 3.4/5.0</p>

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
    </PageLayout>
  );
};

export default Institute;
