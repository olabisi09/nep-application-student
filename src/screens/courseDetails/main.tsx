import styles from "./main.module.scss";
import { ReactComponent as Clock } from "../../assets/clock.svg";
import { ReactComponent as Calendar } from "../../assets/calendar.svg";
import classNames from "classnames";
import { useState } from "react";
import woman from "../../assets/woman.png";

const CourseDetails = () => {
  const [active, setActive] = useState(1);
  const tabs = [
    {
      name: "O'Level",
      content: <List />,
    },
    {
      name: "Direct Entry",
      content: <List />,
    },
    {
      name: "Subsidiary",
      content: <List />,
    },
  ];
  const prospects = [
    "Public Relations",
    "Advertising & Marketing",
    "Human Resources",
    "Business",
    "Event Planning",
    "Education",
  ];

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div>
          <h1>Bachelor of Social Science in Accounting</h1>
          <p>
            You&apos;ll develop the cultural awareness and critical thinking
            skills you need to analyze and produce a broad range of discourse in
            a full spectrum of careers — and to make a difference in whatever
            you do.
          </p>
          <br />
          <div className="small-gap">
            <div className={styles.details}>
              <Clock />
              <span>2 Years/Onsite</span>
            </div>
            <div className={styles.details}>
              <Calendar />
              <span>Intakes: Jan, Apr, Jun, Oct</span>
            </div>
          </div>
          <br />
          <button>Apply</button>
        </div>
        <div className={styles.toc}>
          <a href="#overview">Overview</a>
          <a href="#requirements">Requirements</a>
          <a href="/">Duration</a>
          <a href="/">Degree</a>
          <a href="/">Career Prospects</a>
          <a href="/">Tuition</a>
          <a href="/">Curriculum</a>
          <a href="/">Scholarship Opportunities</a>
          <a href="/">Student Testimonials</a>
          <a href="/">Accreditation</a>
        </div>
      </section>
      <section id="overview" className={styles.overview}>
        <h2>Course Overview</h2>
        <p>
          Communication studies addresses the ways in which words, images,
          gestures, and symbols reflect and affect human behavior. At Estuidar
          University, we explore the many ways that communication can be used —
          and sometimes abused — to effect change in culture, law, politics,
          business, and every other realm in which people express themselves.
          One day in class, your professor might show a social media post from a
          politician or celebrity. You and your classmates analyze, critique,
          and discuss that post from different angles, such as its medium, its
          message, its meanings both expressed and implied, the credibility of
          the messenger, and the cultural impact of the message. Then you write
          your own social-media post in response.
        </p>
      </section>
      <hr />
      <section id="requirements" className={styles.requirements}>
        <h2>Admission Requirements</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit
          necessitatibus vel doloremque debitis repellat tempora odio, mollitia
          dolorem perferendis sequi adipisci soluta quidem fuga architecto
          repudiandae ex itaque aperiam velit!
        </p>
        <br />
        <div className={styles.tabs}>
          {tabs.map((tab, index) => (
            <div className={styles.tabWrapper} key={tab.name}>
              <button
                onClick={() => setActive(index + 1)}
                className={classNames(
                  styles.tab,
                  active === index + 1 ? "active" : ""
                )}
              >
                {tab.name}
              </button>
              {active === index + 1 ? (
                <div className={styles.active}></div>
              ) : null}
            </div>
          ))}
        </div>
        <br />
        <hr />
        <br />
        {tabs[active - 1].content}
      </section>
      <hr />
      <section id="prospects" className={styles.prospects}>
        <h2>Career Prospects</h2>
        <p>
          Our graduates work and intern in a range of jobs in a broad range of
          fields — public relations, marketing, advertising, social media,
          television, radio, magazines, human resources, event planning,
          education, nonprofits, and technology. We’ve also had graduates start
          their own businesses and others go on to graduate school in
          communication, law, public health, strategic communications, and
          education.
        </p>
        <br />
        <div className={styles.grid}>
          {prospects.map((prospect) => (
            <div key={prospect} className={styles.card}>
              <h2>{prospect}</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio
                tempore beatae architecto ratione reprehenderit esse quas sunt
                consequuntur, ipsum iste quo eveniet.
              </p>
            </div>
          ))}
        </div>
      </section>
      <hr />
      <section id="fee" className={styles.fee}>
        <h2>Application Fee</h2>
        <br />
        <div className={classNames(styles.card, styles.textStart)}>
          <p>
            <b>Full-time:</b> Lorem ipsum
          </p>
          <p>
            <b>Part-time:</b> Lorem ipsum
          </p>
        </div>
      </section>
      <section id="tuition" className={styles.tuition}>
        <h2>Tuition</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam
          cupiditate numquam error perspiciatis quis dolores quam saepe maiores
          quisquam. Delectus sint culpa earum doloremque nemo recusandae. Magnam
          amet aliquam voluptate!
        </p>
        <br />
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <th>Year 1</th>
              <th>Year 2</th>
              <th>Year 3</th>
              <th>Year 4</th>
            </thead>
            <tbody>
              {Array.from({ length: 4 }, (_, index) => (
                <tr key={index}>
                  <td>Lorem ipsum dolor</td>
                  <td>Lorem ipsum dolor</td>
                  <td>Lorem ipsum dolor</td>
                  <td>Lorem ipsum dolor</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section id="curriculum" className={styles.curriculum}>
        <h2>Curriculum</h2>
        <br />
        <div className={styles.tabs}>
          {["Year 1", "Year 2", "Year 3"].map((tab, index) => (
            <div className={styles.tabWrapper} key={tab}>
              <button
                onClick={() => setActive(index + 1)}
                className={classNames(
                  styles.tab,
                  active === index + 1 ? "active" : ""
                )}
              >
                {tab}
              </button>
              {active === index + 1 ? (
                <div className={styles.active}></div>
              ) : null}
            </div>
          ))}
        </div>
        <br />
        <hr />
        <br />
        <List />
      </section>
      <section id="scholarship" className={styles.scholarship}>
        <h2>Scholarship Opportunities</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero minus
          perspiciatis magnam, in maxime.
        </p>
        <ul className={styles.list2}>
          <li>
            <span>New Foundation for Life Organization Scholarships</span>
            <ul>
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
            </ul>
          </li>
          <li>
            <span>Cyberspace Limited.ng Technology Scholarships</span>
            <ul>
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
            </ul>
          </li>
        </ul>
      </section>
      <section id="testimonials" className={styles.testimonials}>
        <h2>Student Testimonials</h2>
        <p>
          <img src={woman} alt="" />
          <h3>Meet Sophia Gustuf</h3>
          <h4>
            Chartered Accountant &amp; Marketing Director at Cyberspace Limited
          </h4>
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibu.
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus.
        </p>
      </section>
      <br />
      <hr />
      <section id="accreditation" className={styles.accreditation}>
        <h2>Accreditation</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
          corporis nesciunt voluptate quae reprehenderit esse exercitationem
          laborum expedita, laboriosam inventore amet ducimus quia, quasi, fuga
          aperiam ab in ex quas.
        </p>
      </section>
      <section className={styles.apply}>
        <h2>Are you ready to take the next step toward your future career?</h2>
        <button>Apply</button>
      </section>
    </div>
  );
};

export default CourseDetails;

const List = () => {
  return (
    <ul className={styles.list}>
      <li>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Temporibus,
        dicta! Laudantium laboriosam consectetur mollitia iusto aperiam delectus
        repellat officiis dolore ut.
      </li>
      <li>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Temporibus,
        dicta! Laudantium laboriosam consectetur mollitia iusto aperiam delectus
        repellat officiis dolore ut.
      </li>
      <li>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Temporibus,
        dicta! Laudantium laboriosam consectetur mollitia iusto aperiam delectus
        repellat officiis dolore ut.
      </li>
      <li>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Temporibus,
        dicta! Laudantium laboriosam consectetur mollitia iusto aperiam delectus
        repellat officiis dolore ut.
      </li>
      <li>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Temporibus,
        dicta! Laudantium laboriosam consectetur mollitia iusto aperiam delectus
        repellat officiis dolore ut.
      </li>
    </ul>
  );
};
