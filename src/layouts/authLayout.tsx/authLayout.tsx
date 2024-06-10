import { Outlet } from "react-router-dom";

import styles from "./style.module.scss";
import { ReactComponent as LogoIcon } from "../../assets/logo.svg";

const AuthLayout = () => {
  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <div>
          <div>
            <LogoIcon />
            <h3>
              KWARARAFA <br /> UNIVERSITY WUKARI
            </h3>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>
    </section>
  );
};

export default AuthLayout;
