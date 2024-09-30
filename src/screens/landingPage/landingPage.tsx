import { Card } from "antd";
import styles from "./styles.module.scss";

import { ReactComponent as PlusIcon } from "../../assets/plus_icon.svg";
import { ReactComponent as UserIcon } from "../../assets/user_icon.svg";
import { ReactComponent as WebIcon } from "../../assets/web_icon.svg";
import { useNavigate } from "react-router-dom";
import { routes } from "../../routes";
import { useEffect } from "react";
import { useAtomValue } from "jotai";
import { userAtom } from "../../utils/store";

const LandingPage = () => {
  const user = useAtomValue(userAtom);
   
  const navigate = useNavigate();

  const handleNavigation = (route: string) => {
    navigate(route);
  };

  useEffect(() => {
    if (!user || !user?.token) {
      navigate(routes.auth.landing);
    } else if (user?.isNewUser) {
      navigate(routes.onboarding)
    } else {
      navigate(routes.dashboard.bioData)
    }
  }, [user, navigate])

  return (
    <section className={styles.container}>
      <div>
        <Card>
          <div className={styles.cardChild}>
            <div>
              <h3>Welcome to our portal</h3>
            </div>

            <div>
              {data.map((item, index) => (
                <div key={index}>
                  <button
                    className={styles.buttonStyle}
                    onClick={() => handleNavigation(item?.route)}
                  >
                    <div>
                      <div>{item.icon}</div>
                      <p>{item.text}</p>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default LandingPage;

const data = [
  { icon: <PlusIcon />, text: "New Applicant", route: routes.main.home },
  { icon: <UserIcon />, text: "Returning Applicant", route: routes.auth.login },
  // { icon: <UserIcon />, text: "Returning Student", route: routes.auth.login },
  { icon: <WebIcon />, text: "Back to Website", route: routes.main.home },
];
