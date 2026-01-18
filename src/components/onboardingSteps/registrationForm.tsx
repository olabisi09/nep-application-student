import { useAtomValue } from "jotai";
import styles from "./styles.module.scss";
import { userAtom } from "../../utils/store";
import { Divider, Image } from "antd";
import { formatDate } from "../../utils/formatDate";
import classNames from "classnames";
import { formatCurrency } from "../../utils/currency";

interface RegistrationFormProps {
  personalInfo: PersonalInfo;
  institutions?: InstitutionData[];
  qualifications?: QualificationData[];
  workHistory?: WorkHistoryData[];
  nyscUpload: NyscUpload;
  printRef: React.RefObject<HTMLDivElement>;
  shouldPayLateApplicationFee: boolean;
  lateApplicationFee: number;
  discountAmount: number;
  totalAmount: number;
}

const RegistrationForm = ({
  personalInfo,
  institutions,
  qualifications,
  workHistory,
  nyscUpload,
  printRef,
  shouldPayLateApplicationFee,
  lateApplicationFee,
  discountAmount,
  totalAmount,
}: RegistrationFormProps) => {
  const user = useAtomValue(userAtom);

  const isValidDate = (date: string | null) => {
    return date !== null && date.includes("0001-01-01") === false;
  };

  return (
    <div
      className={classNames(styles.reviewWrapper, styles.printForm)}
      ref={printRef}
    >
      <section className={styles.reviewContainer}>
        <div>
          <div>
            <h5>Application Details</h5>
          </div>

          <div>
            <div>
              <Divider className={styles.divider} type="vertical" />
              <Divider
                className={styles.dashedDivider}
                type="vertical"
                dashed
              />
            </div>

            <div className={styles.textWrapper}>
              <div className={styles.institutionReview}>
                <div>
                  <p>Program:</p>
                  <p>{user?.programName}</p>
                </div>
                <div>
                  <p>Program Type:</p>
                  <p>{user?.programType}</p>
                </div>
                <div>
                  <p>Mode of Study:</p>
                  <p>{user?.modeOfStudyName}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.reviewContainer}>
        <div>
          <div>
            <h5>1.</h5>
            <h5>Bio-data</h5>
          </div>

          <div>
            <div>
              <Divider className={styles.divider} type="vertical" />
              <Divider
                className={styles.dashedDivider}
                type="vertical"
                dashed
              />
            </div>

            <div className={styles.textWrapper}>
              <div className={styles.image}>
                <Image
                  width={120}
                  height={100}
                  src={personalInfo?.imageUrl}
                  alt="review"
                />
              </div>

              <div className={styles.institutionReview}>
                <div>
                  <p>First Name:</p>
                  <p>{personalInfo?.fName}</p>
                </div>
                <div>
                  <p>Middle Name:</p>
                  <p>{personalInfo?.mNane}</p>
                </div>
                <div>
                  <p>Last Name:</p>
                  <p>{personalInfo?.lName}</p>
                </div>
                <div>
                  <p>Gender:</p>
                  <p>{personalInfo?.gender}</p>
                </div>
                <div>
                  <p>Phone No:</p>
                  <p>{personalInfo?.phoneNo}</p>
                </div>
                <div>
                  <p>Email:</p>
                  <p>{personalInfo?.email}</p>
                </div>
                <div>
                  <p>Address:</p>
                  <p>
                    {personalInfo?.address} {personalInfo?.zipCode}.
                  </p>
                </div>
                <div>
                  <p>Country:</p>
                  <p>{personalInfo?.countryName}</p>
                </div>
                <div>
                  <p>Date Of Birth:</p>
                  <p>{formatDate(personalInfo?.dateOfBirth)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {user && user?.programType?.toLowerCase()?.includes("msc") && (
        <section className={styles.reviewContainer}>
          <div>
            <div>
              <h5>2.</h5>
              <h5>Institution</h5>
            </div>

            <div>
              <div>
                <Divider className={styles.divider} type="vertical" />
                <Divider
                  className={styles.dashedDivider}
                  type="vertical"
                  dashed
                />
              </div>

              <div className={styles.textWrapper}>
                {institutions?.map((item, index) => (
                  <div key={item?.id} className={styles.institutionReview}>
                    <div>
                      <p>Institution Attended:</p>
                      <p>{item?.institutionName}</p>
                    </div>

                    <div>
                      <p>Discipline:</p>
                      <p>{item?.discipline}</p>
                    </div>

                    <div>
                      <p>Year(start date):</p>
                      <p>{formatDate(item?.startDate)}</p>
                    </div>

                    <div>
                      <p>Year(end date):</p>
                      <p>{formatDate(item?.endDate)}</p>
                    </div>

                    <div>
                      <p>Grade:</p>
                      <p>{item?.cgpa}/5.0</p>
                    </div>

                    {index + 1 < institutions?.length && <hr />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {qualifications && qualifications?.length > 0 && (
        <section className={styles.reviewContainer}>
          <div>
            <div>
              <h5>2.</h5>
              <h5>Qualification</h5>
            </div>

            <div>
              <div>
                <Divider className={styles.divider} type="vertical" />
                <Divider
                  className={styles.dashedDivider}
                  type="vertical"
                  dashed
                />
              </div>

              <div className={styles.textWrapper}>
                {qualifications &&
                  qualifications?.map((item, index) => (
                    <div key={item?.id} className={styles.institutionReview}>
                      <div>
                        <p>Qualification Type:</p>
                        <p>{item?.qualificationType}</p>
                      </div>

                      <div>
                        <p>Exam Number:</p>
                        <p>{item?.examNumber}</p>
                      </div>

                      <div className={styles.qualification}>
                        <p>O'level Result:</p>

                        <div className={styles.subject}>
                          {item?.subjects?.map((subject) => (
                            <div>
                              <div>
                                <p>{subject?.subject}</p>
                                <p>{subject?.grade}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className={styles.docStyle}>
                        <a
                          href={item?.certificateiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.certificateLink}
                        >
                          {item?.certificateiUrl || "No document uploaded"}
                        </a>
                      </div>
                      {index + 1 < qualifications?.length && <hr />}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={styles.reviewContainer}>
        <div>
          <div>
            <h5>3.</h5>
            <h5>Work History</h5>
          </div>

          <div>
            <div>
              <Divider className={styles.divider} type="vertical" />
              <Divider
                className={styles.dashedDivider}
                type="vertical"
                dashed
              />
            </div>

            <div className={styles.textWrapper}>
              {workHistory?.map((item, index) => (
                <div key={item?.id} className={styles.institutionReview}>
                  <div>
                    <p>Company:</p>
                    <p>{item?.companyName}</p>
                  </div>
                  <div>
                    <p>Role:</p>
                    <p>{item?.position}</p>
                  </div>
                  <div>
                    <p>Duration:</p>
                    <p>{`${formatDate(item?.startDate)} - ${
                      isValidDate(item?.endDate)
                        ? formatDate(item?.endDate)
                        : "Present"
                    }`}</p>
                  </div>
                  <div className={styles.textWrapper}>
                    <div className={styles.docStyle}>
                      <p>NYSC Document</p>
                      <a
                        href={item.employmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.certificateLink}
                      >
                        {item.employmentUrl || "No document uploaded"}
                      </a>
                    </div>
                  </div>

                  {index + 1 < workHistory?.length && <hr />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {Object.keys(nyscUpload)?.length > 0 && (
        <section className={styles.reviewContainer}>
          <div>
            <div>
              <h5>4.</h5>
              <h5>Document Upload</h5>
            </div>

            <div>
              <div>
                <Divider className={styles.divider} type="vertical" />
                <Divider
                  className={styles.dashedDivider}
                  type="vertical"
                  dashed
                />
              </div>

              <div className={styles.textWrapper}>
                <div className={styles.docStyle}>
                  <p>NYSC Document</p>
                  <a
                    href={nyscUpload?.nyscUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.certificateLink}
                  >
                    {nyscUpload?.nyscUrl || "No document uploaded"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={styles.reviewContainer}>
        <div>
          <div>
            <h5>5.</h5>
            <h5>Payment Details</h5>
          </div>

          <div>
            <div>
              <Divider className={styles.divider} type="vertical" />
              <Divider
                className={styles.dashedDivider}
                type="vertical"
                dashed
              />
            </div>

            <div className={styles.textWrapper}>
              <div className={styles.institutionReview}>
                <div>
                  <p>Application Fee:</p>
                  <p>{formatCurrency(user?.earlyApplicationAmount ?? 0)}</p>
                </div>
                {shouldPayLateApplicationFee && (
                  <div>
                    <p>Late Application Fee:</p>
                    <p>{formatCurrency(lateApplicationFee)}</p>
                  </div>
                )}
                {discountAmount > 0 && (
                  <div>
                    <p>Discount:</p>
                    <p>{formatCurrency(discountAmount)}</p>
                  </div>
                )}
                <div>
                  <p>Total Amount:</p>
                  <p>{formatCurrency(totalAmount ?? 0)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RegistrationForm;
