import Button from "../../custom/button/button";
import { ReactComponent as Add } from "../../assets/Plus Math.svg";
import { ReactComponent as Back } from "../../assets/Left.svg";
import { ReactComponent as Delete } from "../../assets/Delete.svg";
import { ReactComponent as Print } from "../../assets/Print.svg";
import { ReactComponent as DownloadPdf } from "../../assets/Export Pdf.svg";
import PageLayout from "../../layouts/pageLayout/pageLayout";
import styles from "./styles.module.scss";

const WorkHistory = () => {
  return (
    <PageLayout
      heading="Work History"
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
      <section className={styles?.section}>
        <p>Company: Cyberspace Limited</p>
        <p>Role: Designer</p>
        <p>Duration:2022-2023 </p>
      </section>
    </PageLayout>
  );
};

export default WorkHistory;
