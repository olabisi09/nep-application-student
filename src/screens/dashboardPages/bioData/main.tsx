import Button from "../../../custom/button/button";
import { ReactComponent as Edit } from "../../../assets/Edit.svg";
import { ReactComponent as Download } from "../../../assets/Export Pdf.svg";
import { ReactComponent as Picture } from "../../../assets/Rectangle 47.svg";
import { ReactComponent as Cancel } from "../../../assets/cancel.svg";

import styles from "./styles.module.scss";
import PageLayout from "../../../layouts/pageLayout/pageLayout";
import { Modal } from "antd";
import { useState } from "react";
import EditBioData from "./editBiodata";

const BioData = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
       <PageLayout
      heading="Bio-Data"
      headerActions={
        <>
          <Button   onClick={() => {setShowModal(true) }}iconBefore={<Edit />} text="Edit" />
          <Button iconBefore={<Download />} text="Download" bgColor="#CE9938" />
        </>
      }
    >
      <div className={styles.profile_image_col}>
        <div className={styles.profile_image_wrapper}>
          <div className={styles.image}>
            <Picture className={styles.avatar} />
          </div>
        </div>
      </div>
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

    
<Modal
        open={showModal}
        footer=""
        onCancel={() => setShowModal(false)}
        centered
        closeIcon={<Cancel/>}
        className="modal"
        width={1000}

      >
       <EditBioData/>
      </Modal>
    </>
 
  );
};

export default BioData;
