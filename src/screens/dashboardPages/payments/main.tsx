import Button from "../../../custom/button/button";
import { ReactComponent as DownloadPdf } from "../../../assets/Export Pdf.svg";
import { ReactComponent as Error } from "../../../assets/Error.svg";
import PageLayout from "../../../layouts/pageLayout/pageLayout";
import { App, Modal, Spin, Table } from "antd";
import { useEffect, useState } from "react";
import { useQueries } from "@tanstack/react-query";
import {
  getPaymentHistoryByApplicantId,
  queryProcessedPayment,
} from "../../../utils/request";
import { useAtom } from "jotai";
import { userAtom } from "../../../utils/store";
import styles from "../dashboardPage.module.scss";
import statusStyles from "./style.module.scss";
import { formatFullDate, formattedTime } from "../../../utils/formatDate";

const Payments = () => {
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useAtom(userAtom);

  const { notification } = App.useApp();

  const queryParams = new URLSearchParams(window.location.search);
  const transactionRef = queryParams.get("ref") ?? "";

  const PAYMENT_FAILED = "Failed";
  const PAYMENT_SUCCESSFUL = "Successful";

  useEffect(() => {
    setUser({ ...user, isNewUser: true });
  }, [user, setUser]);

  const queries = useQueries({
    queries: [
      {
        queryKey: ["query-process-payment"],
        queryFn: () => queryProcessedPayment(transactionRef),
        enabled: !!transactionRef,
      },
      {
        queryKey: ["get-payment-history"],
        queryFn: () => getPaymentHistoryByApplicantId(user?.applicantId),
      },
    ],
  });

  const queryProcessedPaymentQuery = queries[0];
  const paymentHistoryQuery = queries[1];

  const queryProcessedPaymentData = queryProcessedPaymentQuery?.data;
  const isQueryProcessedPaymentLoading = queryProcessedPaymentQuery?.isLoading;

  const paymentHistoryData = paymentHistoryQuery?.data?.data;
  const isPaymentHistoryLoading = paymentHistoryQuery?.isLoading;

  useEffect(() => {
    if (queryProcessedPaymentData?.transactionStatus === PAYMENT_SUCCESSFUL) {
      notification.success({
        message: "Success",
        description: queryProcessedPaymentData?.message,
      });
    } else if (
      queryProcessedPaymentData?.transactionStatus === PAYMENT_FAILED
    ) {
      notification.error({
        message: "Error",
        description: queryProcessedPaymentData?.message,
      });
    }
  }, [queryProcessedPaymentData, notification]);

  const column = [
    {
      title: "Reference Number",
      dataIndex: "paymentReference",
      key: "paymentReference",
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (text: string) => <span>{text || "N/A"}</span>,
    },
    {
      title: "Item",
      dataIndex: "item",
      key: "item",
      render: (text: string) => <span>{text || "N/A"}</span>,
    },
    {
      title: "Payment Date",
      dataIndex: "paymentDate",
      key: "paymentDate",
      render: (text: string) => (
        <div className={statusStyles.date}>
          <p>{formatFullDate(text)}</p>
          <p>{formattedTime(text)}</p>
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "paymentStatus",
      key: "paymentStatus",
      render: (text: string) => (
        <span
          className={
            text === PAYMENT_SUCCESSFUL
              ? statusStyles.completed
              : statusStyles.pending
          }
        >
          {text}
        </span>
      ),
    },
  ];

  if (isPaymentHistoryLoading || isQueryProcessedPaymentLoading) {
    return <Spin size="large" />;
  }

  return (
    <>
      <PageLayout
        heading="Payments"
        headerActions={
          <>
            {/* <Button
              iconBefore={<DownloadPdf />}
              text="Download"
              bgColor="#CE9938"
            /> */}
          </>
        }
      >
        <Table
          columns={column}
          dataSource={paymentHistoryData}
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
              <Button text="Cancel" />
              <Button bgColor="red" text="Delete" />
            </span>
          </section>
        </main>
      </Modal>
    </>
  );
};

export default Payments;
