import Button from "../../../custom/button/button";
import { ReactComponent as Edit } from "../../../assets/Edit.svg";
import { ReactComponent as Document } from "../../../assets/Group (5).svg";
import { ReactComponent as DownloadPdf } from "../../../assets/Export Pdf.svg";
import PageLayout from "../../../layouts/pageLayout/pageLayout";
import styles from "../dashboardPage.module.scss";

const qualifications = [
  { subject: 'Mathematics', grade: 'A1' },
  { subject: 'English', grade: 'A1' },
  { subject: 'Accounting', grade: 'A1' },
  { subject: 'Civic Education', grade: 'A1' },
  { subject: 'Vocational Studies', grade: 'A1' },
];

const documents = [
  { title: 'Transcript', doc: 'Doc.pdf', size: '911kb' }
];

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
          {qualifications.map((qualification, index) => (
            <div className={styles.textRow} key={index}>
              <p className={styles.textCell}>{index === 0 ? 'O’level Result:' : ''}</p>
              <p className={styles.textCell}>{qualification.subject}</p>
              <p className={styles.textCell}>{qualification.grade}</p>
            </div>
          ))}
        </section>
      </section>

      <section className={styles.docTable}>
        {documents.map((document, index) => (
          <div className={styles.docRow} key={index}>
            <div className={styles.docCell}>
              <p className={styles.title}>{document.title} </p>
              <Document className={styles.doc} />
              <p className={styles.doc}>{document.doc}</p>
              <p className={styles.size}>{document.size}</p>
            </div>
          </div>
        ))}
      </section>
    </PageLayout>
  );
};

export default QualificationView;
