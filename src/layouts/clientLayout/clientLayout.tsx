import { Outlet } from "react-router-dom";
import { ReactComponent as Logo } from "../../assets/logo.svg";
import { ReactComponent as Magnifier } from "../../assets/magnifier.svg";
import { ReactComponent as Envelope } from "../../assets/envelope.svg";
import { ReactComponent as Phone } from "../../assets/phone.svg";
import styles from "./styles.module.scss";

const ClientLayout = () => {
  return (
    <main>
      <nav className={styles.header}>
        <Logo />
        <ul className={styles.links}>
          <li>
            <span>Admission</span>
            <span className={styles.linkLine}></span>
          </li>
          <li>
            <span>Apply</span>
            <span className={styles.linkLine}></span>
          </li>
          <li>
            <span>Student Life</span>
            <span className={styles.linkLine}></span>
          </li>
          <li>
            <span>About Us</span>
            <span className={styles.linkLine}></span>
          </li>
          <li>
            <span>Contact Us</span>
            <span className={styles.linkLine}></span>
          </li>
          <div className={styles.search}>
            <Magnifier />
            <input type="text" placeholder="Type here..." />
          </div>
        </ul>
      </nav>
      <nav className={styles.contact}>
        <section>
          <p>Any questions?</p>
          <div>
            <Envelope />
            <span>info@kuw.edu.ng</span>
          </div>
          {/* <div>
          <Envelope />
          <span>info@kuw.edu.ng</span>
        </div> */}
        </section>
        <section></section>
      </nav>
      <div>
        <Outlet />
      </div>
      <footer>Blah</footer>
    </main>
  );
};

export default ClientLayout;
