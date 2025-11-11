import { NavLink, useNavigate } from "react-router-dom";
import { ReactComponent as JHULogo } from "../../assets/jhu-logo.svg";
import { ReactComponent as BioData } from "../../assets/biodata.svg";
import { ReactComponent as Institute } from "../../assets/institute.svg";
import { ReactComponent as WorkHistory } from "../../assets/workHistory.svg";
import { ReactComponent as Payments } from "../../assets/payment.svg";
import { ReactComponent as Dashboard } from "../../assets/dashboard.svg";
import { ReactComponent as Logout } from "../../assets/Logout (1).svg";
import styles from "./dashboardLayout.module.scss";
import { useResetAtom } from "jotai/utils";
import { userAtom } from "../../utils/store";
import { useAtom } from "jotai";
import { routes } from "../../routes";

const Sidebar = () => {
  const resetUser = useResetAtom(userAtom);
  const navigate = useNavigate();
  const [user, setUser] = useAtom(userAtom);

  const handleUserSignOut = () => {
    resetUser();
    localStorage.removeItem("student-info");

    setUser({
      isNewUser: null,
      applicantId: "",
      token: "",
      programType: "",
      firstName: "",
      lastName: "",
      email: "",
      phoneNo: "",
      applicationName: "",
      sessionId: 0,
      programTypeId: 0,
    });

    localStorage.clear();

    navigate(routes.auth.login);
  };

  const handleNavigateToHome = () => {
    navigate(routes.auth.landing);
  };

  return (
    <>
      <div className={styles.wrapper}>
        <div className={styles.logo}>
          <JHULogo onClick={handleNavigateToHome} />
        </div>

        {/* <span className={styles.name}>
          <p>KWARARAFA</p>
          <p>UNIVERSITY</p>
        </span> */}
      </div>

      <nav className={styles.sidebarNav}>
        <NavLink
          className={({ isActive }) =>
            isActive ? styles.activeLink : styles.nonActive
          }
          to={"/dashboard"}
        >
          <span className={styles.link}>
            <span>
              <Dashboard />
            </span>

            <span className={styles.linkText}>Dashboard</span>
          </span>
        </NavLink>

        <NavLink
          className={({ isActive }) => (isActive ? styles.activeLink : "")}
          to={"/bio-data"}
        >
          <span className={styles.link}>
            <span>
              <BioData />
            </span>

            <span className={styles.linkText}>Bio-data</span>
          </span>
        </NavLink>

        {user && user?.programType?.toLowerCase()?.includes("msc") && (
          <NavLink
            className={({ isActive }) => (isActive ? styles.activeLink : "")}
            to={"/institute"}
          >
            <span className={styles.link}>
              <span>
                <Institute />
              </span>

              <span className={styles.linkText}>Institution</span>
            </span>
          </NavLink>
        )}

        {user && user?.programType?.toLowerCase()?.includes("bsc") && (
          <NavLink
            className={({ isActive }) => (isActive ? styles.activeLink : "")}
            to={"/qualification"}
          >
            <span className={styles.link}>
              <span>
                <Institute />
              </span>

              <span className={styles.linkText}>Qualification</span>
            </span>
          </NavLink>
        )}

        <NavLink
          className={({ isActive }) => (isActive ? styles.activeLink : "")}
          to={"/work-history"}
        >
          <span className={styles.link}>
            <span>
              <WorkHistory />
            </span>

            <span className={styles.linkText}>Work History</span>
          </span>
        </NavLink>

        <NavLink
          className={({ isActive }) => (isActive ? styles.activeLink : "")}
          to={"/payments"}
        >
          <span className={styles.link}>
            <span>
              <Payments />
            </span>

            <span className={styles.linkText}>Payments</span>
          </span>
        </NavLink>

        <span className={styles.logout} onClick={handleUserSignOut}>
          <span className={styles.link}>
            <span>
              <Logout />
            </span>
            Logout
          </span>
        </span>
      </nav>
    </>
  );
};

export default Sidebar;
