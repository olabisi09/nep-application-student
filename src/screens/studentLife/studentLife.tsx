import { Image } from "antd";
import styles from "./styles.module.scss";
import { Button, Card } from "../../custom";
import { Link, useParams } from "react-router-dom";
import { Accordion } from "../../components";
import { useQueries, useQuery } from "@tanstack/react-query";
import { getOverviewByStudentLifeId, getStudentLife } from "../../request";
import { number } from "yup";

const StudentLife = () => {
  const { id } = useParams();
  const results = useQueries({
    queries: [
      {
        queryKey: ["get-StudentLife"],
        queryFn: getStudentLife,
      },
      {
        queryKey: ["get-OverViewByStudentLifeId"],
        queryFn: () => getOverviewByStudentLifeId(id),
      },
    ],
  });

  const getCurrentStudentLife = data?.data[data?.data?.length - 1];

  return (
    <div className={styles.container}>
      <section className={styles.studentLife}>
        <div>
          <div>
            <h2>STUDENT LIFE</h2>
            <p>{getCurrentStudentLife?.description}</p>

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
          <h3>Overview</h3>
          <p>
            Our university takes full advantage of its location in one of the
            most vibrant and diverse cities in the world. The Kwararafa mission
            drives our focus on quality education for all and service to our
            neighbors in need. Since our founding in 1919, The Kwararafa
            University has redrawn and redefined the boundaries of intellectual
            and creative thought as a preeminent academic center. Our rigorous,
            multidimensional approach to education dissolves walls between
            disciplines and helps nurture progressive minds. At our university,
            students have the academic freedom to shape their unique, individual
            paths for a complex and rapidly changing world.
          </p>
        </div>

        <div>
          <Image width="100%" height={480} src="/student_overview.png" />
        </div>
      </section>

      <section className={styles.summary}>
        <div>
          {overviewSummary.map((item) => (
            <div>
              <h1>{item.total}</h1>
              <h5>{item.text}</h5>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.campusExperience}>
        <div>
          <h3>The Campus Experience</h3>
          <p>
            Kwararafa’s 55-acre campus is situated just one block from the exact
            center of New York. Art galleries, sporting events,
            made-from-scratch meals, live music, a room with a view — everything
            this city has to offer is less than 3.5 miles away. And usually,
            it’s right on campus.
          </p>
        </div>

        <div>
          <div>
            {campusExperienceData.map((item) => (
              <Card>
                <div className={styles.card}>
                  <h3>{item.number}</h3>
                  <p>{item.content}</p>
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
          <h3>Support & Guidance</h3>
          <p>
            We can help with a range of topics. Find out about the guidance and
            support you’ll get if you need a helping hand with academic life –
            or life in general – when you study with us. Need support now with
            applying to uni or student finance? See our guides on{" "}
            <Link to="" className={styles.link}>
              how to apply
            </Link>{" "}
            or{" "}
            <Link to="" className={styles.link}>
              tuition and fees
            </Link>
             . <br /> Need support now with applying to uni or student finance?
            See our guides on how to apply and fees and finance or our
            information for international students.
          </p>
        </div>

        <div>
          <Accordion
            title="Health and well-being support"
            children={
              <>
                <p>
                  Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
                  Aenean commodo ligula eget dolor. Aenean massa. Cum sociis
                  natoque penatibus.{" "}
                </p>
              </>
            }
          />
          <Accordion title="Learning and Academic Support" />
          <Accordion title="Support for Care Leavers" />
          <Accordion title="International Students Support" />
          <Accordion title="Financial Support Team" />
        </div>
      </section>

      <section className={styles.activities}>
        <h3>Student Activities</h3>
        <p>
          At Kwararafa, students take part in a broad range of academic,
          cultural, social, and political organizations. Write for the school
          newspaper, work with university leaders through student government,
          make your debut with visual and performing arts groups, and lend a
          hand in community service.
        </p>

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

const campusExperienceData = [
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
