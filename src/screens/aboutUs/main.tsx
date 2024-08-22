import { useState } from "react";

import { Card } from "../../custom";
import styles from "./main.module.scss";
import IconLabel from "./iconLabel";

import { ReactComponent as TargetIcon } from "../../assets/target.svg";
import { ReactComponent as BulbIcon } from "../../assets/bulb.svg";
import { ReactComponent as NextIcon } from "../../assets/next.svg";
import { ReactComponent as PreviousIcon } from "../../assets/previous.svg";

const AboutUs = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevClick = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex < 0 ? prevIndex - 1 : managementData.length - 3
    );
  };

  const handleNextClick = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex < managementData.length - 3 ? prevIndex + 1 : 0
    );
  };

  const displayItems =
    managementData.length < 3
      ? managementData
      : managementData.slice(currentIndex, currentIndex + 3);

  return (
    <div>
      <section className={styles.banner}>
        <h1>About Us</h1>
      </section>

      <section className={styles.missionAndVision}>
        <div>
          <div>
            <Card className={styles.cardStyle}>
              <div className={styles.cardChildren}>
                <h3>MISSION AND VALUES</h3>
                <p>
                  Kwararafa University is a distinguished public university,
                  values learning in the business, education and sciences as a
                  cornerstone of individual development and a vital foundation.
                  We will ensure that our students develop both the skills that
                  a sound education provides and the competencies essential for
                  success and leadership in the emerging creative economy. We
                  will also lead to generating practical and theoretical
                  knowledge that enables people to better understand our world
                  and improve conditions for local and global communities.
                </p>
              </div>
            </Card>

            <IconLabel>
              <TargetIcon className={styles.icon} />
            </IconLabel>
          </div>

          <div>
            <Card className={styles.cardStyle}>
              <div className={styles.cardChildren}>
                <h3>VISION</h3>
                <p>
                  At Kwararafa University, we will be the preeminent
                  intellectual and creative center for effective engagement in a
                  world that increasingly demands better-designed objects,
                  communication, systems, and organizations to meet social
                  needs.
                </p>
              </div>
            </Card>

            <IconLabel>
              <BulbIcon className={styles.icon} />
            </IconLabel>
          </div>
        </div>
      </section>

      <hr />

      <section className={styles.history}>
        <div>
          <img src="/history.png" alt="history" />
        </div>

        <div>
          <div>
            <h3>HISTORY</h3>
            <div className={styles.lineWrapper}>
              <span className={styles.linkLine}></span>
            </div>
          </div>

          <p>
            Kwararafa University Wukari was licensed as Wukari Jubilee by the
            National Universities Commission in 2005. It took off in March, 2006
            with 61 students as the first community promoted University in
            Nigeria, the first University in Taraba State and the second private
            University in the North East Geopolitical zone of Nigeria. Located
            at Wukari an ancient city that was for a while the headquarters of
            the historically famous Kwararafa Confederacy, the University
            officially changed its name from Wukari Jubilee to Kwararafa in
            February 2012 to reflect the cultural and historical roots of the
            confederacy which at the zenith of its powers extended to modern
            Niger, Plateau, Kogi, Nassarawa and Benue States and FCT in the
            north central geo-political zone, Edo and Cross River in the
            South-south zone, Kebbi, Kaduna, Kano and Katsina States in the
            north west zone and Bauchi, Gombe, Yobe and Adamawa States in the
            north east zone. Kwararafa University enjoys cordial relations with
            its host community and attracts students from Taraba and 22 other
            states of the Federation.
          </p>
        </div>
      </section>

      <hr />

      <section className={styles.management}>
        <div>
          <h3>SCHOOL MANAGEMENT</h3>
          <div className={styles.lineWrapper}>
            <span className={styles.linkLine}></span>
          </div>
        </div>

        <div className={styles.cardContainer}>
          {managementData?.length > 3 && (
            <div className={styles.prevButton} onClick={handlePrevClick}>
              <PreviousIcon />
            </div>
          )}

          {displayItems.map((item, index) => (
            <div key={index}>
              <Card className={styles.managementCard}>
                <div>
                  <img src={item.img} alt={item.name} />

                  <div>
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              </Card>
            </div>
          ))}

          {managementData.length > 3 && (
            <div className={styles.nextButton} onClick={handleNextClick}>
              <NextIcon />
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AboutUs;

const managementData = [
  {
    img: "/prof_1.png",
    name: "Prof Austin Agu",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.",
  },
  {
    img: "/prof_2.png",
    name: "Prof Austin Agu",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.",
  },
  {
    img: "/prof_3.png",
    name: "Prof Austin Agu",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.",
  },
  {
    img: "/prof_3.png",
    name: "Prof Austin Agu",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.",
  },
  {
    img: "/prof_1.png",
    name: "Prof Austin Agu",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.",
  },
  {
    img: "/prof_2.png",
    name: "Prof Austin Agu",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.",
  },
];
