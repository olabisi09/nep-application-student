import Accordion from "../../components/accordion/accordion";
import styles from "./main.module.scss";
import news1 from "../../assets/news-1.png";
import news2 from "../../assets/news-2.png";
import news3 from "../../assets/news-3.png";
import { ReactComponent as Handshake } from "../../assets/handshake.svg";
import { ReactComponent as Badge } from "../../assets/badge.svg";
import { ReactComponent as Support } from "../../assets/support.svg";
import { ReactComponent as Scroll } from "../../assets/scroll.svg";
import { ReactComponent as Arrow } from "../../assets/arrow.svg";
import { Link, useNavigate } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";
import api from "../../utils/api";
import {
  GetCategoriesResponse,
  GetEventsResponse,
  GetProgramsResponse,
  Event,
  GetFaqResponse,
  Faq,
  GetWhyUsResponse,
  WhyUs,
  GetFaqItemResponse,
  FaqTitle,
} from "./types";

const Home = () => {
  const navigate = useNavigate();
  const [whyQuery, faqQuery, faqItemQuery, newsQuery] = useQueries({
    queries: [
      // {
      //   queryKey: ["get-faculties"],
      //   queryFn: async () =>
      //     (await api.get("/Academics/GetAllCategoryAsync"))
      //       ?.data as GetCategoriesResponse,
      // },
      // {
      //   queryKey: ["get-programs"],
      //   queryFn: async () =>
      //     (await api.get("/Academics/GetAllProgramAsync"))
      //       ?.data as GetProgramsResponse,
      // },
      {
        queryKey: ["get-why-school"],
        queryFn: async () =>
          (await api.get("/HomePage/HomePage/GetAllWhySchoolItemByWhyId?Id=1"))
            ?.data as GetWhyUsResponse,
      },
      {
        queryKey: ["get-faq"],
        queryFn: async () =>
          (await api.get("/HomePage/homePage/GetAllFaq"))
            ?.data as GetFaqResponse,
      },
      {
        queryKey: ["get-faq-items"],
        queryFn: async () =>
          (await api.get("/HomePage/homePage/GetFaqItemsByFaqId?Id=3"))
            ?.data as GetFaqItemResponse,
      },
      {
        queryKey: ["get-news-and-events"],
        queryFn: async () =>
          (await api.get("/HomePage/HomePage/GetAllNewEvent"))
            ?.data as GetEventsResponse,
      },
    ],
  });

  const whys = whyQuery.data?.data as WhyUs[];
  const events = newsQuery.data?.data as Event[];
  const faqTitle = faqQuery.data?.data as FaqTitle;
  const faqItems = faqItemQuery.data?.data as Faq[];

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
          {whys &&
            whys?.length > 0 &&
            whys?.map((item) => (
              <div className={styles.why} key={item.id}>
                <img src={item.iconUrl} alt="icon" className={styles.whyIcon} />
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          {/* <div className={styles.why}>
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
          </div> */}
        </div>
      </section>
      <section className={styles.faq}>
        <div className={styles.faqHeading}>
          <h2>Frequently asked questions</h2>
          <br />
          <p className={styles.faqDescription}>
            These are the most commonly asked questions about Kwarafa
            University. Can&apos;t find what you&apos;re looking for?{" "}
            <a href="/">
              <u>Contact our friendly team.</u>
            </a>
          </p>
        </div>
        <div className={styles.answers}>
          {faqItems &&
            faqItems.length > 0 &&
            faqItems.map((item, index) => (
              <details open={index === 0} key={item.id}>
                <summary>
                  <span>{item.question}</span>
                  <Arrow />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          <Scroll className={styles.scroll} />
        </div>
      </section>
      <section className={styles.news}>
        <div className={styles.heading}>
          <h2>News and Events</h2>
          <span className="underline"></span>
        </div>
        <br />
        <div className={styles.posts}>
          {events &&
            events?.map((item) => (
              <div key={item.id}>
                <div className={styles.newsImg}>
                  <img src={news1} alt="" />
                </div>
                <h4>{item.title}</h4>
                <small>May 23rd, 2023</small>
                <p>{item.description}</p>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
