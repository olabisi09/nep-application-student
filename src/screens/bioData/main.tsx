import Button from "../../custom/button/button";
import { ReactComponent as Edit } from "../../assets/Edit.svg";
import { ReactComponent as Delete } from "../../assets/Delete.svg";
import { ReactComponent as Print } from "../../assets/Print.svg";
import { ReactComponent as DownloadPdf } from "../../assets/Export Pdf.svg";
import styles from "./styles.module.scss";
import PageLayout from "../../layouts/pageLayout/pageLayout";

const BioData = () => {

  return (
    <PageLayout
      heading="Bio-Data"
      headerActions={
        <>
          <Button iconBefore={<Edit />} text="Edit" />
          <Button iconBefore={<Delete />} text="Delete" bgColor="#F44336" />
        </>
      }
      footerActions={
        <>
        <Button iconBefore={<Print />} text="Print" />
       <Button iconBefore={<DownloadPdf />} text="Download pdf"   />

     </>
      }
    >
      <section className={styles?.section}>
        <p>First Name: Stephanie </p>
        <p>Middle Name: Uyomiahole </p>
        <p>Last Name: Ojo </p>
        <p>Gender: Female </p>
        <p>Phone No: +234 81 234 5678 </p>
        <p>Email: stephanieojouyomi@gmail.com </p>
        <p>Adderess: 25, Mano Lane, Victoria Island, Lekki, Lagos, 200310.</p>
        <p>Country: Nigeria</p>
        <p>Date Of Birth: 05/04/1998</p>
      </section>
    </PageLayout>
  );
};

export default BioData;
