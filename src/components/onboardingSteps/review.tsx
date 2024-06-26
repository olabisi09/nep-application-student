import { Divider, Image } from "antd";
import styles from "./styles.module.scss";
import { ReactComponent as FileIcon } from "../../assets/file.svg";

const Review = () => {
  return (
    <div>
      <section className={styles.section}>
        <h2>Review</h2>
        <p>Please review your information before you proceed</p>
        <hr />
      </section>

      <div className={styles.reviewWrapper}>
        <section className={styles.reviewContainer}>
          <div>
            <div>
              <h4>1.</h4>
              <h4>Bio-data</h4>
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
                <Image
                  width={120}
                  height={100}
                  src="/review_image.png"
                  alt="review"
                />
                <div>
                  <p>First Name:</p>
                  <p>Stephanie</p>
                </div>
                <div>
                  <p>Middle Name:</p>
                  <p>Stephanie</p>
                </div>
                <div>
                  <p>Last Name:</p>
                  <p>Stephanie</p>
                </div>
                <div>
                  <p>Gender:</p>
                  <p>Female</p>
                </div>
                <div>
                  <p>Phone No:</p>
                  <p>+234 81 234 5678</p>
                </div>
                <div>
                  <p>Email:</p>
                  <p>stephanieojouyomi@gmail.com</p>
                </div>
                <div>
                  <p>Address:</p>
                  <p>25, Mano Lane, Victoria Island, Lekki, Lagos, 200310.</p>
                </div>
                <div>
                  <p>Country:</p>
                  <p>Nigeria</p>
                </div>
                <div>
                  <p>Date Of Birth:</p>
                  <p>05/04/1998</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.reviewContainer}>
          <div>
            <div>
              <h4>2.</h4>
              <h4>Institution</h4>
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
                <div>
                  <p>Institution Attended:</p>
                  <p>Deeper Life High School</p>
                </div>
                <div>
                  <p>Discipline:</p>
                  <p>Social Science</p>
                </div>
                <div>
                  <p>Year(start date):</p>
                  <p>05/04/2018</p>
                </div>
                <div>
                  <p>Year(end date):</p>
                  <p>05/04/2018</p>
                </div>
                <div>
                  <p>Grade:</p>
                  <p>3.4/5.0</p>
                </div>
                <div className={styles.result}>
                  <p>O'level Result:</p>
                  <div>
                    <div>
                      <p>Mathematics</p>
                      <p>A1</p>
                    </div>
                    <div>
                      <p>English</p>
                      <p>B2</p>
                    </div>
                    <div>
                      <p>Accounting</p>
                      <p>C5</p>
                    </div>
                    <div>
                      <p>Civic Education</p>
                      <p>A1</p>
                    </div>
                    <div>
                      <p>Vocational Studies</p>
                      <p>A1</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.reviewContainer}>
          <div>
            <div>
              <h4>3.</h4>
              <h4>Work History</h4>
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
                <div>
                  <p>Company:</p>
                  <p>Cyberspace Limited</p>
                </div>
                <div>
                  <p>Role:</p>
                  <p>Designer</p>
                </div>
                <div>
                  <p>Duration:</p>
                  <p>2022-2023</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.reviewContainer}>
          <div>
            <div>
              <h4>4.</h4>
              <h4>Document Upload</h4>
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
                {documentData.map((item, index) => (
                  <div className={styles.docStyle} key={index}>
                    <p>{item.type}</p>
                    <FileIcon />
                    <p>{item.name}</p>
                    <p>{item.size}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Review;

const documentData = [
  { type: "Evidence of Employment", name: "Doc.pdf", size: "911kb"},
  { type: "Transcript", name: "Doc.pdf", size: "911kb"},
];
