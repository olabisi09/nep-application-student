import Button from "../../../custom/button/button";
import { ReactComponent as Add } from "../../../assets/Plus Math.svg";
import { ReactComponent as Back } from "../../../assets/Left.svg";
import { ReactComponent as Delete } from "../../../assets/Delete.svg";
import { ReactComponent as Print } from "../../../assets/Print.svg";
import { ReactComponent as DownloadPdf } from "../../../assets/Export Pdf.svg";
import { ReactComponent as Error } from "../../../assets/Error.svg";
import PageLayout from "../../../layouts/pageLayout/pageLayout";
import styles from "../dashboardPage.module.scss";
import { Modal, Table } from "antd";
import { data } from "./data";
import FilterSelect from "../../../custom/filterSelect/filterSelect";
import { useState } from "react";

const Payments = () => {
  const [showModal, setShowModal] = useState(false);

  const column = [
    {
      title: "Email",
      dataIndex: "Email",
      key: "Email",
    },
    {
      title: "Phone No.",
      dataIndex: "Phone",
      key: "Phone",
      render: (text: string) => <span>{text || "N/A"}</span>,
    },
    {
      title: "Student Name",
      dataIndex: "StudenName",
      key: "StudenName",
      render: (text: string) => <span>{text || "N/A"}</span>,
    },
    {
      title: "Date",
      dataIndex: "TransDate",
      key: "TransDate",
    },
    {
      title: "Email",
      dataIndex: "Email",
      key: "Email",
    },
    {
      title: "Phone No.",
      dataIndex: "Phone",
      key: "Phone",
      render: (text: string) => <span>{text || "N/A"}</span>,
    },
    {
      title: "Student Name",
      dataIndex: "StudenName",
      key: "StudenName",
      render: (text: string) => <span>{text || "N/A"}</span>,
    },
    {
      title: "Date",
      dataIndex: "TransDate",
      key: "TransDate",
    },
  ];
  return (
    <>
      <PageLayout
        heading="Payments"
        headerActions={
          <>
            <Button iconBefore={<DownloadPdf/>}
              text="Download"
              bgColor="#CE9938"
            />
          </>
        }
       
      >
        {/* <div className={styles.rectangle}>
          <span>Filter</span>
          <FilterSelect
            placeholder="Category"
            // options={categoryOptions}
            // value={category}
            // onChange={handleSelectCategory}
          ></FilterSelect>
        </div> */}
        <Table
          columns={column}
          dataSource={data}
          className={styles.row}
          rowKey={"DueYear"}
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
        closeIcon={false}
        className="modal"
      >
        <main className={styles.modalMain}>
          <section className={styles.modalSection}>
            <Error />

            <p>Are you sure you want to delete these details?</p>
            <span className={styles.modalButton}>
            <Button  text="Cancel" />
            <Button bgColor="red"  text="Delete" />
          </span>

          </section>
        </main>
  
      </Modal>
    </>
  );
};

export default Payments;
