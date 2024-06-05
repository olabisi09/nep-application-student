import React from "react";
import Button from "../../custom/button/button";
import { ReactComponent as Add } from "../../assets/Plus Math.svg";
import { ReactComponent as Back } from "../../assets/Left.svg";
import { ReactComponent as Delete } from "../../assets/Delete.svg";
import { ReactComponent as Print } from "../../assets/Print.svg";
import { ReactComponent as DownloadPdf } from "../../assets/Export Pdf.svg";
import HeaderWithActions from "../../layouts/contentLayout/contentLayout";
import FooterLayout from "../../layouts/contentLayout/footerLayout/footerLayout";

const WorkHistory = () => {
  return (
    <main>
      <HeaderWithActions
        heading="Work History"
        actions={
          <>
            <Button iconBefore={<Back />} text="Back" />

            <Button iconBefore={<Add />} text="Add" />
            <Button iconBefore={<Delete />} text="Delete" bgColor="#F44336" />
          </>
        }
      />
      <section style={{ marginBlockEnd: "10rem" }}>
        <p>Company: Cyberspace Limited</p>
        <p>Role: Designer</p>
        <p>Duration:2022-2023 </p>
      </section>
      <FooterLayout
        actions={
          <>
            <Button iconBefore={<Print />} text="Print" />
            <Button iconBefore={<DownloadPdf />} text="Download pdf" />
          </>
        }
      />
    </main>
  );
};

export default WorkHistory;
