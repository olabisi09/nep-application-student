import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Input,
  Modal,
  Space,
  Spin,
  Tag,
  Typography,
} from "antd";
import styles from "./styles.module.scss";
import { useAtomValue } from "jotai";
import { userAtom } from "../../../utils/store";

type Status = "offered" | "accepted" | "rejected" | "pending";

type AdmissionData = {
  studentName: string;
  programName: string;
  session: string;
  admissionId: string;
  status: Status;
};

const mockFetchAdmissionStatus = () =>
  new Promise<AdmissionData>((resolve) => {
    setTimeout(() => {
      resolve({
        studentName: "Ada Lovelace",
        programName: "B.Sc. Computer Science",
        session: "2025/2026",
        admissionId: "ADM-2026-0142",
        status: "offered",
      });
    }, 900);
  });

const statusConfig: Record<Status, { label: string; color: string }> = {
  offered: { label: "Admission Offered", color: "geekblue" },
  accepted: { label: "Accepted", color: "green" },
  rejected: { label: "Rejected", color: "red" },
  pending: { label: "Pending", color: "gold" },
};

const AdmissionStatus = () => {
  const user = useAtomValue(userAtom);
  const [loading, setLoading] = useState(true);
  const [admissionData, setAdmissionData] = useState<AdmissionData | null>(
    null,
  );
  const [status, setStatus] = useState<Status>("pending");
  const [acceptModalOpen, setAcceptModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [rejectionSubmitted, setRejectionSubmitted] = useState(false);
  const fullName = `${user?.firstName} ${user?.lastName}`;

  useEffect(() => {
    let isMounted = true;
    mockFetchAdmissionStatus().then((data) => {
      if (!isMounted) return;
      setAdmissionData(data);
      setStatus(data.status);
      setLoading(false);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const isActionable = useMemo(() => status === "offered", [status]);
  const canReject = useMemo(
    () => isActionable && rejectionReason.trim().length > 4,
    [isActionable, rejectionReason],
  );

  const handleAccept = () => {
    setStatus("accepted");
    setAcceptModalOpen(true);
  };

  const handleRejectSubmit = () => {
    setStatus("rejected");
    setRejectionSubmitted(true);
  };

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <Typography.Title level={2} className={styles.title}>
          Admission Status
        </Typography.Title>
        <Typography.Paragraph className={styles.subtitle}>
          Review your admission offer and respond at your convenience.
        </Typography.Paragraph>
      </div>

      <Card className={styles.card}>
        {loading ? (
          <div className={styles.loading}>
            <Spin size="large" />
            <Typography.Text>
              Fetching your admission details...
            </Typography.Text>
          </div>
        ) : (
          <div className={styles.content}>
            <div className={styles.statusRow}>
              <Typography.Title level={4} className={styles.sectionTitle}>
                Current Status
              </Typography.Title>
              <Tag
                color={statusConfig[status].color}
                className={styles.statusTag}
              >
                {statusConfig[status].label}
              </Tag>
            </div>

            {admissionData && (
              <div className={styles.details}>
                <div>
                  <Typography.Text type="secondary">Student</Typography.Text>
                  <Typography.Title level={5}>{fullName}</Typography.Title>
                </div>
                <div>
                  <Typography.Text type="secondary">Program</Typography.Text>
                  <Typography.Title level={5}>
                    {user?.programName}
                  </Typography.Title>
                </div>
                {/* <div>
                  <Typography.Text type="secondary">Session</Typography.Text>
                  <Typography.Title level={5}>
                    {user?.sessionId}
                  </Typography.Title>
                </div> */}
                <div>
                  <Typography.Text type="secondary">
                    Applicant ID
                  </Typography.Text>
                  <Typography.Title level={5}>
                    {user?.applicantId}
                  </Typography.Title>
                </div>
              </div>
            )}

            {status === "accepted" && (
              <Alert
                type="success"
                showIcon
                message="Congratulations! You've accepted your admission offer."
                description="We can’t wait to welcome you on campus."
                className={styles.alert}
              />
            )}

            {status === "rejected" && (
              <Alert
                type="info"
                showIcon
                message="We're sorry you won’t be joining us."
                description="Thank you for letting us know. We wish you the very best ahead."
                className={styles.alert}
              />
            )}

            {isActionable && (
              <div className={styles.actions}>
                <Space size={12} wrap>
                  <Button type="primary" size="large" onClick={handleAccept}>
                    Accept Admission
                  </Button>
                  <Button type="default" size="large" danger>
                    Reject Admission
                  </Button>
                </Space>

                <div className={styles.rejectSection}>
                  <Typography.Title level={5} className={styles.rejectTitle}>
                    If you&apos;d like to decline, please tell us why.
                  </Typography.Title>
                  <Input.TextArea
                    value={rejectionReason}
                    onChange={(event) => setRejectionReason(event.target.value)}
                    placeholder="Share your reason for rejecting the admission offer..."
                    rows={4}
                  />
                  <div className={styles.rejectFooter}>
                    <Typography.Text type="secondary">
                      Minimum 5 characters.
                    </Typography.Text>
                    <Button
                      type="primary"
                      danger
                      onClick={handleRejectSubmit}
                      disabled={!canReject}
                    >
                      Submit Rejection
                    </Button>
                  </div>
                  {rejectionSubmitted && (
                    <Typography.Text className={styles.rejectConfirm}>
                      We have recorded your response.
                    </Typography.Text>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </Card>

      <Modal
        open={acceptModalOpen}
        onCancel={() => setAcceptModalOpen(false)}
        onOk={() => setAcceptModalOpen(false)}
        okText="Continue"
        title="Welcome to the next chapter"
      >
        <Typography.Paragraph>
          Congratulations! Your acceptance has been received. We&apos;ll send
          onboarding details to your email shortly.
        </Typography.Paragraph>
      </Modal>
    </div>
  );
};

export default AdmissionStatus;
