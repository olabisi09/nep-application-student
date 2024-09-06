import { NavLink, useNavigate } from "react-router-dom";
import { ReactComponent as KwarafaLogo } from "../../assets/logo.svg";
import { ReactComponent as BioData } from "../../assets/biodata.svg";
import { ReactComponent as Institute } from "../../assets/institute.svg";
import { ReactComponent as WorkHistory } from "../../assets/workHistory.svg";
import { ReactComponent as Payments } from "../../assets/payment.svg";
import { ReactComponent as Dashboard } from "../../assets/dashboard.svg";
import { ReactComponent as Logout } from "../../assets/Logout (1).svg";
import styles from "./dashboardLayout.module.scss";
import { useResetAtom } from "jotai/utils";
import { userAtom } from "../../utils/store";

const Sidebar = () => {
  const resetUser = useResetAtom(userAtom);
  const navigate = useNavigate();

  const handleUserSignOut = () => {
    resetUser();
    localStorage.removeItem("student-info");
    navigate("/");
  };

  return (
    <>
      <div className={styles.wrapper}>
        <KwarafaLogo className={styles.logo} />

        <span className={styles.name}>
          <p>KWARARAFA</p>
          <p>UNIVERSITY WAKARI</p>
        </span>
      </div>
      <nav className={styles.sidebarNav}>
        <NavLink
          className={({ isActive }) => (isActive ? styles.activeLink : "")}
          to={"/dashboard"}
        >
          <span>
            <Dashboard />
          </span>
          Dashboard
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.activeLink : "")}
          to={"/bio-data"}
        >
          <span>
            <BioData />
          </span>
          Bio-data
        </NavLink>

        <NavLink
          className={({ isActive }) => (isActive ? styles.activeLink : "")}
          to={"/institute"}
        >
          <span>
            <Institute />
          </span>
          Institution
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.activeLink : "")}
          to={"/qualification"}
        >
          <span>
            <Institute />
          </span>
          Qualification
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.activeLink : "")}
          to={"/work-history"}
        >
          <span>
            <WorkHistory />
          </span>
          Work History
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.activeLink : "")}
          to={"/payments"}
        >
          <span>
            {" "}
            <Payments />
          </span>
          Payments
        </NavLink>

        <span className={styles.logout} onClick={handleUserSignOut}>
          <span>
            {" "}
            <Logout />
          </span>
          Logout
        </span>
      </nav>
    </>
  );
};

export default Sidebar;
