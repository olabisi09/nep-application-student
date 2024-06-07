import Button from "../../custom/button/button";
import { ReactComponent as Add } from "../../assets/Plus Math.svg";
import { ReactComponent as Back } from "../../assets/Left.svg";
import { ReactComponent as Delete } from "../../assets/Delete.svg";
import { ReactComponent as Print } from "../../assets/Print.svg";
import { ReactComponent as DownloadPdf } from "../../assets/Export Pdf.svg";
import PageLayout from "../../layouts/pageLayout/pageLayout";
import styles from "./styles.module.scss";
import { Table } from "antd";
import { data } from "../payments/data";
import FilterSelect from "../../custom/filterSelect/filterSelect";

const WorkHistory = () => {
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
    <PageLayout
      heading="Institution"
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
      <div className={styles.rectangle}>
        <span>Filter</span>
        <FilterSelect
          placeholder="Filter"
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
  );
};

export default WorkHistory;
