import Accordion from "../../components/accordion/accordion";
import styles from "./main.module.scss";
import news1 from "../../assets/news-1.png";
import news2 from "../../assets/news-2.png";
import news3 from "../../assets/news-3.png";
import { ReactComponent as Handshake } from "../../assets/handshake.svg";
import { ReactComponent as Badge } from "../../assets/badge.svg";
import { ReactComponent as Support } from "../../assets/support.svg";
import { ReactComponent as Scroll } from "../../assets/scroll.svg";
import { Link, useNavigate } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";
import api from "../../utils/api";
import { GetCategoriesResponse, GetProgramsResponse } from "./types";

const Home = () => {
  const [facultyQuery, programQuery] = useQueries({
    queries: [
      {
        queryKey: ["get-faculties"],
        queryFn: async () =>
          (await api.get("/Academics/GetAllCategoryAsync"))
            ?.data as GetCategoriesResponse,
      },
      {
        queryKey: ["get-programs"],
        queryFn: async () =>
          (await api.get("/Academics/GetAllProgramAsync"))
            ?.data as GetProgramsResponse,
      },
    ],
  });
  const navigate = useNavigate();
  const courses = [
    "Management & Social Sciences",
    "B.Sc Accounting",
    "B.Sc Banking and Finance",
  ];
  return (
    <div>
      <section className={styles.hero}>
        <h1>
          Leadership is not about being in charge. It's about taking care of
          those in your charge.
        </h1>
        <button>Apply Now</button>
      </section>
      <section className={styles.programmes}>
        <div className={styles.heading}>
          <h2>Explore Programs and Academics</h2>
          <span className="underline"></span>
        </div>
        <br />
        <p className={styles.body}>
          Advance your studies by enrolling to take one of our Graduate programs
          which shape you for a more diverging economy. Kwararafa University
          operates three (3) Colleges, namely, Social and Management Sciences,
          Natural and Applied Sciences and Education.
        </p>
        <br />
        <div className={styles.flexColumn}>
          <Accordion
            title="M.Sc Computer Science"
            children={
              <>
                {courses.map((course) => (
                  <div key={course} className={styles.course}>
                    <p>{course}</p>
                    <div className="small-gap">
                      <button onClick={() => navigate("/course-details")}>
                        Read more
                      </button>
                      <button>Apply</button>
                    </div>
                  </div>
                ))}
              </>
            }
          />
          <Accordion
            title="M.Sc Computer Science"
            children={
              <>
                {courses.map((course) => (
                  <div key={course} className={styles.course}>
                    <p>{course}</p>
                    <div className="small-gap">
                      <button>Read more</button>
                      <button>Apply</button>
                    </div>
                  </div>
                ))}
              </>
            }
          />
          <Accordion title="Natural and Applied Science" />
          <Accordion title="Education" />
          <Accordion title="Engineering" />
          <Accordion title="Health Science" />
          <Accordion title="Law and Arts" />
        </div>
      </section>
      <section className={styles.whySchool}>
        <div className={styles.heading}>
          <h2>Why Kwararafa University?</h2>
          <span className="underline"></span>
        </div>
        <br />
        <div className={styles.smallGap}>
          <div className={styles.why}>
            <Handshake />
            <h3>EXPERTISE</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
              porro mollitia quisquam eum voluptas sequi eos eligendi officiis
              necessitatibus fugit, vitae unde, tempora molestiae quam quia quae
              odit ipsa omnis!
            </p>
          </div>
          <div className={styles.why}>
            <Badge />
            <h3>QUALITY</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
              porro mollitia quisquam eum voluptas sequi eos eligendi officiis
              necessitatibus fugit, vitae unde, tempora molestiae quam quia quae
              odit ipsa omnis!
            </p>
          </div>
          <div className={styles.why}>
            <Support />
            <h3>SUPPORT</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
              porro mollitia quisquam eum voluptas sequi eos eligendi officiis
              necessitatibus fugit, vitae unde, tempora molestiae quam quia quae
              odit ipsa omnis!
            </p>
          </div>
        </div>
      </section>
      <section className={styles.faq}>
        <div>
          <h3>Common Questions Students are Asking Us</h3>
          <br />
          <h4>How to Apply?</h4>
          <h4>Where is it?</h4>
          <h4>How much does it cost?</h4>
          <br />
          <button className={styles.cta}>View All</button>
        </div>
        <div className={styles.answers}>
          <p>Our application process is very easy:</p>
          <ol>
            <li>
              You Apply <br /> Tell us a little about yourself and we’ll help
              with the rest. Our convenient online application tool only takes
              10 minutes to complete.
            </li>
            <br />
            <li>
              We Connect <br /> After you submit your application, an admissions
              representative will contact you and will help you to complete the
              process.
            </li>
            <br />
            <li>
              You Get Ready <br /> Once you&apos;ve completed your application
              and connected with an admissions representative, you’re ready to
              create your schedule.
            </li>
            <br />
            <p>
              Find our application form <Link to={"/"}>here</Link>
            </p>
          </ol>
          <Scroll />
        </div>
      </section>
      <section className={styles.news}>
        <div className={styles.heading}>
          <h2>News and Events</h2>
          <span className="underline"></span>
        </div>
        <br />
        <div className={styles.posts}>
          <div>
            <div className={styles.newsImg}>
              <img src={news1} alt="" />
            </div>
            <h4>4th Workshop “Advanced Materials”</h4>
            <small>May 23rd, 2023</small>
            <p>
              Capacity Building Workshop on Distance Learning Running a capacity
              building workshop on Distance Learning for Estuar university,
              jointly organised by the University of London Centre.
            </p>
          </div>
          <div>
            <div className={styles.newsImg}>
              <img src={news2} alt="" />
            </div>
            <h4>Life as a Distance Learning Student</h4>
            <small>May 23rd, 2023</small>
            <p>
              Effective Time Management Traditionally, most people find the norm
              in education to involve lectures in physical classrooms.
              Tutor-student interaction is perceived as being only physical.
            </p>
          </div>
          <div>
            <div className={styles.newsImg}>
              <img src={news3} alt="" />
            </div>
            <h4>Improve your English and Prepare for College Transfer</h4>
            <small>May 23rd, 2023</small>
            <p>
              Learn English From U.S. Instructors, Locals or Mentors Prospective
              international students may also want to consider learning American
              English through a summer program.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
