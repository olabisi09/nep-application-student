import Button from "../../custom/button/button";
import { ReactComponent as Add } from "../../assets/Plus Math.svg";
import { ReactComponent as Back } from "../../assets/Left.svg";
import { ReactComponent as Delete } from "../../assets/Delete.svg";
import { ReactComponent as Print } from "../../assets/Print.svg";
import { ReactComponent as DownloadPdf } from "../../assets/Export Pdf.svg";
import { ReactComponent as Error } from "../../assets/Error.svg";
import PageLayout from "../../layouts/pageLayout/pageLayout";
import styles from "./styles.module.scss";
import { Modal, Table } from "antd";
import { data } from "./data";
import FilterSelect from "../../custom/filterSelect/filterSelect";
import { useState } from "react";

const WorkHistory = () => {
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
  ];
  return (
    <>
      <PageLayout
        heading="Payments"
        headerActions={
          <>
            <Button iconBefore={<Add />} text="Add" />
            <Button
            onClick={() => {
              setShowModal(true);
            }}
              iconBefore={<Delete/>
              }
              text="Delete"
              bgColor="#F44336"
            />
          </>
        }
        footerActions={
          <>
            <Button iconBefore={<Print />} text="Print" />
            <Button iconBefore={<DownloadPdf />} text="Download pdf" />
          </>
        }
      >
        <div className={styles.rectangle}>
          <span>Filter</span>
          <FilterSelect
            placeholder="Category"
            // options={categoryOptions}
            // value={category}
            // onChange={handleSelectCategory}
          ></FilterSelect>
        </div>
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
        {/* <section className={styles.modalSection}>

          <p>Are you sure you want to delete these details?</p>
        <Button iconBefore={<Print />} text="Print" />
            <Button iconBefore={<DownloadPdf />} text="Download pdf" />
            <div style={{background:'black'}}>dndjdjd</div>

        </section> */}
      </Modal>
    </>
  );
};

export default WorkHistory;
