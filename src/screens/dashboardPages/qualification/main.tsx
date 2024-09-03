import Button from "../../../custom/button/button";
import { ReactComponent as Add } from "../../../assets/Plus Math.svg";
import { ReactComponent as Delete } from "../../../assets/deleteIcon.svg";
import { ReactComponent as View } from "../../../assets/view.svg";
import { ReactComponent as Print } from "../../../assets/Print.svg";
import { ReactComponent as DownloadPdf } from "../../../assets/Export Pdf.svg";
import { ReactComponent as Cancel } from "../../../assets/cancel.svg";
import PageLayout from "../../../layouts/pageLayout/pageLayout";
import styles from "../dashboardPage.module.scss";
import { Modal, Table } from "antd";
import { data } from "../payments/data";
import FilterSelect from "../../../custom/filterSelect/filterSelect";
import { useState } from "react";
import AddQualifications from "./addQualification";
import { useNavigate } from "react-router-dom";

const Qualification = () => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate()

  const column = [
    {
      title: "Email",
      dataIndex: "Email",
      key: "Email1",
    },
    {
      title: "Phone No.",
      dataIndex: "Phone",
      key: "Phone2",
      render: (text: string) => <span>{text || "N/A"}</span>,
    },
    {
      title: "Student Name",
      dataIndex: "StudenName",
      key: "StudenNames3",
      render: (text: string) => <span>{text || "N/A"}</span>,
    },
    {
      title: "Date",
      dataIndex: "TransDate",
      key: "TransDate4",
    },
    {
      title: "Email",
      dataIndex: "Email",
      key: "Email5",
    },
    {
      title: "Phone No.",
      dataIndex: "Phone",
      key: "Phone6",
      render: (text: string) => <span>{text || "N/A"}</span>,
    },
    {
      title: "Student Name",
      dataIndex: "StudenName",
      key: "StudenName7",
      render: (text: string) => <span>{text || "N/A"}</span>,
    },
    {
      title: "Action",
      dataIndex: "TransDate",
      key: "TransDate8",
      render: (text: string) => <span>{<> <View onClick={()=>{navigate('/view-qualification')}} style={{marginInlineEnd:'1rem'}}/>  <Delete/> </>}</span>,

    },
  ];
  return (
    <>
      <PageLayout
        heading="Qualifications"
        headerActions={
          <>
           <Button onClick={()=>{setShowModal(true)}} iconBefore={<Add/>}
              text="Add"
            />
            <Button iconBefore={<DownloadPdf/>}
              text="Download"
              bgColor="#CE9938"
            />
          </>
        }
       
      >
      
        <Table
          columns={column}
          dataSource={data}
          className={styles.row}
          rowKey={"Email1"}
          scroll={{ x: 400 }}
          //   pagination={{ current: currentPage, pageSize: pageSize, onChange: handlePaginationChange, position: ["bottomCenter"] }}
          pagination={false}
        />
      </PageLayout>
      <Modal
        open={showModal}
        footer=""
        onCancel={() => setShowModal(false)}
        centered
        closeIcon={<Cancel/>}
        width={900}

      >
       <AddQualifications/>
  
      </Modal>
    </>
  );
};

export default Qualification;
