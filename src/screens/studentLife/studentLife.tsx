import { Image } from "antd";
import styles from "./styles.module.scss";
import { Button, Card } from "../../custom";
import { Link } from "react-router-dom";
import { Accordion } from "../../components";
import { useQueries } from "@tanstack/react-query";
import {
  getCampusExperienceByStudentLifeId,
  getCampusExperienceItemByCampusExperienceId,
  getOverviewByStudentLifeId,
  getSchoolSummaryByStudentLifeId,
  getStudentActivityByStudentLifeId,
  getStudentActivityItemByStudentActivityId,
  getStudentLife,
  getSupportGuidanceByStudentLifeId,
  getSupportItemBySupportGuidanceId,
} from "./request";
import { sanitizeHtml } from "../../utils/sanitizeHtml";
import { useEffect, useState } from "react";

const StudentLife = () => {
  const [studentLifeId, setStudentLifeId] = useState("");

  const [campusExperienceId, setCampusExperienceId] = useState("");

  const [supportGuidanceId, setSupportGuidanceId] = useState("");

  const [studentActivityId, setStudentActivityId] = useState("");

  const queries = useQueries({
    queries: [
      {
        queryKey: ["get-StudentLife"],
        queryFn: getStudentLife,
      },
      {
        queryKey: ["get-overview-studentLife-id"],
        queryFn: () => getOverviewByStudentLifeId(parseInt(studentLifeId)),
        enabled: !!parseInt(studentLifeId),
      },
      {
        queryKey: ["get-school-summary"],
        queryFn: () => getSchoolSummaryByStudentLifeId(parseInt(studentLifeId)),
        enabled: !!parseInt(supportGuidanceId),
      },
      {
        queryKey: ["get-campus-experience"],
        queryFn: () =>
          getCampusExperienceByStudentLifeId(parseInt(studentLifeId)),
        enabled: !!parseInt(studentLifeId),
      },
      {
        queryKey: ["get-campus-experience-id"],
        queryFn: () =>
          getCampusExperienceItemByCampusExperienceId(
            parseInt(campusExperienceId)
          ),
        enabled: !!parseInt(campusExperienceId),
      },
      {
        queryKey: ["get-supportGuidance-studentLife-id"],
        queryFn: () =>
          getSupportGuidanceByStudentLifeId(parseInt(studentLifeId)),
        enabled: !!parseInt(studentLifeId),
      },
      {
        queryKey: ["get-support-guidance-id"],
        queryFn: () =>
          getSupportItemBySupportGuidanceId(parseInt(supportGuidanceId)),
        enabled: !!parseInt(supportGuidanceId),
      },
      {
        queryKey: ["get-student-activity-id"],
        queryFn: () =>
          getStudentActivityByStudentLifeId(parseInt(studentLifeId)),
        enabled: !!parseInt(studentLifeId),
      },
      {
        queryKey: ["get-student-item-id"],
        queryFn: () =>
          getStudentActivityItemByStudentActivityId(
            parseInt(studentActivityId)
          ),
        enabled: !!parseInt(studentActivityId),
      },
    ],
  });

  const studentLifeQuery = queries[0];
  const overviewQuery = queries[1];
  const schoolSummaryQuery = queries[2];
  const campusExperienceQuery = queries[3];
  const campusExperienceItemQuery = queries[4];
  const supportGuidanceQuery = queries[5];
  const supportGuidanceItemQuery = queries[6];
  const studentActivityQuery = queries[7];
  const studentActivityItemQuery = queries[8];

  const studentLifeData = studentLifeQuery?.data?.data ?? [];
  const overviewData = overviewQuery?.data?.data ?? [];
  const schoolSummaryData = schoolSummaryQuery?.data?.data ?? [];
  const campusExperienceData = campusExperienceQuery?.data?.data ?? [];
  const campusExperienceItemData = campusExperienceItemQuery?.data?.data ?? [];
  const supportGuidanceData = supportGuidanceQuery?.data?.data ?? [];
  const supportGuidanceItemData = supportGuidanceItemQuery?.data?.data ?? [];
  const studentActivityData = studentActivityQuery?.data?.data ?? [];
  const studentActivityItemData = studentActivityItemQuery?.data?.data ?? [];

  const overviewToDisplay = overviewData[overviewData?.length - 1];

  const displayStudentActivity =
    campusExperienceData[campusExperienceData?.length - 1];

  const supportToDisplay = supportGuidanceData[supportGuidanceData?.length - 1];

  const studentActivityToDisplay =
    studentActivityData[studentActivityData?.length - 1];

  const id = studentLifeData[0]?.id?.toString();
  const campusId = displayStudentActivity?.id?.toString();
  const supportId = supportToDisplay?.id.toString();
  const activityId = studentActivityToDisplay?.id.toString();

  let currentId = 1;

  const transformCampusExperienceItem = campusExperienceItemData?.map(
    (item) => {
      const newData = {
        number: `${currentId.toString().padStart(2, "0")}.`,
        content: item?.description,
      };

      currentId++;
      return newData;
    }
  );

  useEffect(() => {
    setStudentLifeId(id);
    setCampusExperienceId(campusId);
    setSupportGuidanceId(supportId);
    setStudentActivityId(activityId);
  }, [id, campusId, supportId, activityId]);

  return (
    <div className={styles.container}>
      <section className={styles.studentLife}>
        <div>
          <div>
            <h2>STUDENT LIFE</h2>
            <div
              dangerouslySetInnerHTML={sanitizeHtml(
                studentLifeData[0]?.description
              )}
            />

            <div>
              <div>
                <Button text="Register" />
              </div>
            </div>
          </div>

          <div>
            {summary.map((item, index) => (
              <div key={index}>
                <p>{item}</p>
                {index < summary.length - 1 && <hr />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.overview}>
        <div>
          <h3>{overviewToDisplay?.title}</h3>
          <div
            dangerouslySetInnerHTML={sanitizeHtml(
              overviewToDisplay?.description
            )}
          />
        </div>

        <div>
          <Image width="100%" height={480} src="/student_overview.png" />
        </div>
      </section>

      <section className={styles.summary}>
        <div>
          {schoolSummaryData.map((item) => (
            <div>
              <h1>{item?.figure}</h1>
              <h5>{item?.title}</h5>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.campusExperience}>
        <div>
          <h3>{displayStudentActivity?.title}</h3>
          <div
            dangerouslySetInnerHTML={sanitizeHtml(
              displayStudentActivity?.description
            )}
          />
        </div>

        <div>
          <div>
            {transformCampusExperienceItem.map((item) => (
              <Card>
                <div className={styles.card}>
                  <h3>{item.number}</h3>
                  <div dangerouslySetInnerHTML={sanitizeHtml(item?.content)} />
                </div>
              </Card>
            ))}
          </div>

          <div className={styles.imageGrid}>
            <div>
              <Image src="/campus_1.png" />
              <Image src="/campus_3.png" />
            </div>

            <div>
              <Image src="/campus_2.png" />
              <Image src="/campus_4.png" />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.fitness}>
        <h3>Fitness & Athletics</h3>
        <div>
          <p>
            With nearly a hundred student organisations and societies on campus,
            you will never be short of the opportunities to meet like-minded
            students, make friends, or get involved in events and activities
            that interest you.
          </p>
        </div>

        <div>
          <h5>Fitness</h5>
          <p>
            At the Kwararafa Campus Fitness Center, our programs are designed to
            provide you with information and guidance to maximize your health
            potential. We offer a variety of services to help you achieve your
            fitness goals and maintain a healthy lifestyle. With fully trained
            fitness professionals, we are ready to assist you in meeting your
            health goals.
          </p>
        </div>

        <div className={styles.athletics}>
          <h5>Athletics</h5>
          <p>
            We aim to win while also focusing on how sports can enhance health,
            build character, and create community. Baseball, Basketball, Cross
            Country, Soccer, Tennis, Golf.
          </p>

          <div>
            <div>
              <img src="/sport_1.png" alt="sport1" />
            </div>

            <div className={styles.centeredImage}>
              <img src="/sport_2.png" alt="sport2" />
            </div>

            <div>
              <img src="/sport_3.png" alt="sport3" />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.support}>
        <div>
          <h3>{supportToDisplay?.title}</h3>
          <div
            dangerouslySetInnerHTML={sanitizeHtml(
              supportToDisplay?.description
            )}></div>
        </div>

        <div>
          {supportGuidanceItemData.map((item) => (
            <Accordion
              key={item.id}
              title={item.title}
              children={
                <>
                  <div>{item.description}</div>
                </>
              }
            />
          ))}
        </div>
      </section>

      <section className={styles.activities}>
        <h3>{studentActivityToDisplay?.title}</h3>
        <div
          dangerouslySetInnerHTML={sanitizeHtml(
            studentActivityToDisplay?.description
          )}
        />
        {/* At Kwararafa, students take part in a broad range of academic,
          cultural, social, and political organizations. Write for the school
          newspaper, work with university leaders through student government,
          make your debut with visual and performing arts groups, and lend a
          hand in community service. */}

        <div>
          <div>
            <h3>Public Programs</h3>
            <p>
              Through more than 1,300 events each year, students get a front-row
              seat to history as it’s being made. Like a student at Taraba State
              University you will have access to workshops, lectures,
              performances, interviews, and more. Through more than 1,300 events
              each year, students get a front-row seat to history as it’s being
              made. Like a student at Taraba State University you will have
              access to workshops, lectures, performances, interviews, and more.
            </p>
          </div>

          <div>
            <Image
              width="100%"
              height={400}
              src="/activities.png"
              alt="activities"
            />
          </div>
        </div>
      </section>

      <section className={styles.eventSection}>
        <h3>News and Events</h3>
        <div>
          <span className={styles.linkLine}></span>
        </div>

        <div>
          {newsData.map((item, index) => (
            <div>
              <Image height={200} src={item.img} />
              <h4>{item.heading}</h4>
              <p>{item.date}</p>
              <p>{item.content}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default StudentLife;

const overviewSummary = [
  { total: "20+", text: "STUDENT ORGANIZATIONS AND CLUBS ON CAMPUS" },
  { total: "80+", text: "PUBLIC PROGRAMS EVERY YEAR" },
  { total: "2K+", text: "STUDENTS LIVING IN ON-CAMPUS HOUSING" },
];

const campusExperienceDatas = [
  {
    number: "01.",
    content:
      "Increase the on-campus international student population and introduce further measures to enhance the international environment at Kempbelle University.",
  },
  {
    number: "02.",
    content:
      "Upgrade student living areas on campus to an international standard. Creative spaces in the studying and living area ",
  },
  {
    number: "03.",
    content:
      "Provide flexible housing solutions to meet student circumstances and individual needs.",
  },
];

const newsData = [
  {
    img: "news_1.png",
    heading: "4th Workshop “Advanced Materials”",
    date: "May 23rd, 2023",
    content:
      "Capacity Building Workshop on Distance Learning Running a capacity building workshop on Distance Learning for Estuar university, jointly organised by the University of London Centre.",
  },
  {
    img: "news_2.png",
    heading: "Life as a Distance Learning Student",
    date: "April 29th, 2023",
    content:
      "Effective Time Management Traditionally, most people find the norm in education to involve lectures in physical classrooms.  Tutor-student interaction is perceived as being only physical.",
  },
  {
    img: "news_3.png",
    heading: "Improve your English and Prepare for College Transfer",
    date: "April 11th, 2023",
    content:
      "Learn English From U.S. Instructors, Locals or Mentors Prospective international students may also want to consider learning American English through a summer program.",
  },
];

const summary = [
  "Overview",
  "The Campus Experience",
  "Fitness & Athletics",
  "Support & Guidance",
  "Student Activities",
];
