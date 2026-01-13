import { useAtomValue } from "jotai";
import { paymentReceiptAtom } from "../../../state";
import styles from "./style.module.scss";
import { Button } from "../../../custom";
import { useRef } from "react";
import { ReactComponent as Logo } from "../../../assets/jhu-logo.svg";
import { formatDate } from "../../../utils/formatDate";
import { formatCurrency } from "../../../utils/currency";

const PaymentReceipt = () => {
  const data = useAtomValue(paymentReceiptAtom);
  const receiptRef = useRef(null);

  if (!data) {
    return <p>No receipt data available.</p>;
  }
  return (
    <div>
      <section className={styles.heading}>
        {/* <div className={"headingWithBackArrow"}>
          <button onClick={() => navigate("/payment-history")}>
            <BackArrow />
          </button>
          <h3>Payment Receipt</h3>
        </div> */}
        <Button
          // className={"outlineBtn"}
          //onClick={printReceipt}
          text="Download Receipt"
        />
      </section>
      <br />
      <section ref={receiptRef} className={styles.receiptContainer}>
        <div className={styles.letterHead}>
          <div className={styles.spaceBetween}>
            <Logo className={styles.logo} />
            <h1>Receipt</h1>
          </div>
        </div>
        <br />
        <div className={styles.grid}>
          <div className={styles.receiptDetails}>
            <label>Payment Date</label>
            <h6>{formatDate(data?.paymentDate)}</h6>
          </div>
          <div className={styles.receiptDetails}>
            <label>Applicant Name</label>
            <h6>{data?.fullName}</h6>
          </div>
          <div className={styles.receiptDetails}>
            <label>Reference Number</label>
            <h6>{data?.paymentReference}</h6>
          </div>
          <div className={styles.receiptDetails}>
            <label>Amount</label>
            <h6>{formatCurrency(data?.amount)}</h6>
          </div>
          <div className={styles.receiptDetails}>
            <label>Status</label>
            <h6>{data?.paymentStatus}</h6>
          </div>
          {/* <div className={styles.receiptDetails}>
            <label>Purpose</label>
            <h6>{data?.}</h6>
          </div>
          <div className={styles.receiptDetails}>
            <label>Status</label>
            <h6>{data?.paymentStatus}</h6>
          </div>*/}
        </div>
      </section>
    </div>
  );
};

export default PaymentReceipt;
