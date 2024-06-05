import React from "react";
import Button from "../../custom/button/button";
import { ReactComponent as Edit } from "../../assets/Edit.svg";
import { ReactComponent as Delete } from "../../assets/Delete.svg";
import { ReactComponent as Print } from "../../assets/Print.svg";
import { ReactComponent as DownloadPdf } from "../../assets/Export Pdf.svg";
import HeaderWithActions from "../../layouts/contentLayout/contentLayout";
import FooterLayout from "../../layouts/contentLayout/footerLayout/footerLayout";

const BioData = () => {
  return (
    <main>
      <HeaderWithActions
        heading="Bio-data"
        actions={
          <>
            <Button iconBefore={<Edit />} text="Edit" />
            <Button iconBefore={<Delete />} text="Delete"  bgColor="#F44336"  />
          
          </>
        }
      />
      <section style={{marginBlockEnd:'10rem'}}>
        <p>First Name:  Stephanie </p>
        <p>Middle Name:  Uyomiahole </p>
        <p>Last Name:  Ojo </p>
        <p>Gender:  Female </p>
        <p>Phone No:  +234 81 234 5678 </p>
        <p>Email:  stephanieojouyomi@gmail.com </p>
        <p>Adderess:  25, Mano Lane, Victoria Island, Lekki, Lagos, 200310.</p>
        <p>Country:  Nigeria</p>
        <p>Date Of Birth:  05/04/1998</p>
      </section>
      <FooterLayout
         actions={
          <>
             <Button iconBefore={<Print />} text="Print" />
            <Button iconBefore={<DownloadPdf />} text="Download pdf"   />
          
          </>
        }
      
      />
    </main>
  );
};

export default BioData;
