import Accordion from "../../components/accordion/accordion";
import styles from "./main.module.scss";
import { ReactComponent as Scroll } from "../../assets/scroll.svg";
import { ReactComponent as Arrow } from "../../assets/arrow.svg";
import { useNavigate } from "react-router-dom";
import { useQueries, useQuery } from "@tanstack/react-query";
import api from "../../utils/api";
import {
  GetCategoriesResponse,
  GetEventsResponse,
  Event,
  GetFaqResponse,
  Faq,
  GetWhyUsResponse,
  WhyUs,
  GetFaqItemResponse,
  FaqTitle,
  Category,
  ProgramDataResponse,
  ProgramData,
} from "./types";
import { format } from "date-fns";
import { routes } from "../../routes";
import { sanitizeHtml } from "../../utils/sanitizeHtml";

const Home = () => {
  const navigate = useNavigate();

  const faqQuery = useQuery({
    queryKey: ["get-faq"],
    queryFn: async () =>
      (await api.get("/HomePage/homePage/GetAllFaq"))?.data as GetFaqResponse,
  });

  const facultyQuery = useQuery({
    queryKey: ["get-faculties"],
    queryFn: async () =>
      (await api.get("/Academics/GetAllCategoryAsync"))
        ?.data as GetCategoriesResponse,
  });

  const faculties = facultyQuery.data?.data as Category[];
  const faqTitle = faqQuery.data?.data as FaqTitle;

  const [programQuery, whyQuery, faqItemQuery, newsQuery] = useQueries({
    queries: [
      {
        queryKey: ["get-programs"],
        queryFn: async () =>
          (await api.get(`/Utilities/Utilities/GetAllProgramDetails`))
            ?.data as ProgramDataResponse,
      },
      {
        queryKey: ["get-why-school"],
        queryFn: async () =>
          (await api.get("/HomePage/HomePage/GetAllWhySchoolItemByWhyId?Id=1"))
            ?.data as GetWhyUsResponse,
      },
      {
        queryKey: ["get-faq-items"],
        queryFn: async () =>
          (
            await api.get(
              `/HomePage/homePage/GetFaqItemsByFaqId?Id=${faqTitle?.id}`
            )
          )?.data as GetFaqItemResponse,
        enabled: !!faqTitle?.id,
      },
      {
        queryKey: ["get-news-and-events"],
        queryFn: async () =>
          (await api.get("/HomePage/HomePage/GetAllNewEvent"))
            ?.data as GetEventsResponse,
      },
    ],
  });

  const programs = programQuery.data?.data as ProgramData[];
  const whys = whyQuery.data?.data as WhyUs[];
  const events = newsQuery.data?.data as Event[];
  const faqItems = faqItemQuery.data?.data as Faq[];

  const newsDates = (event: Event) => {
    const formattedDates =
      format(new Date(event?.eventDate), "dd MMMM, yyyy") || "N/A";
    return formattedDates;
  };

  const handleApplyNavigate = () => {
    navigate(routes.auth.register);
  };

  return (
    <div>
      <section className={styles.hero}>
        <h1>
          Leadership is not about being in charge. It's about taking care of
          those in your charge.
        </h1>
        <button onClick={handleApplyNavigate}>Apply Now</button>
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
          {faculties &&
            faculties?.map((item) => (
              <Accordion
                title={item.name}
                key={item.id}
                children={
                  <>
                    {programs
                      ?.filter((x) => x.categoryCodeName === item.name)
                      ?.map((program) => (
                        <div key={program.id} className={styles.course}>
                          <p>{`${program?.programTypeName} ${program?.program}`}</p>
                          <div className="small-gap">
                            <button
                              onClick={() =>
                                navigate(`/course-details/${program?.id}`)
                              }
                            >
                              Read more
                            </button>
                            <button
                              onClick={() =>
                                navigate(
                                  `/register/${program?.programTypeId}/${program?.programId}`
                                )
                              }
                            >
                              Apply
                            </button>
                          </div>
                        </div>
                      ))}
                  </>
                }
              />
            ))}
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
        </div>
      </section>

      <section className={styles.faq}>
        <div className={styles.faqHeading}>
          <h2>{faqTitle?.name}</h2>
          <br />
          <p className={styles.faqDescription}>{faqTitle?.description}</p>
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
                  <img className={styles.image} src={item?.imageUrl} alt="" />
                </div>
                <h4>{item.title}</h4>
                <p>{newsDates(item)}</p>
                <div dangerouslySetInnerHTML={sanitizeHtml(item.description)} />
                {/* <p>{item.description}</p> */}
              </div>
            ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
