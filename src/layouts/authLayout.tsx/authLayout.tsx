import { Outlet } from "react-router-dom";

import styles from "./style.module.scss";
import { ReactComponent as LogoIcon } from "../../assets/logo.svg";

const AuthLayout = () => {
  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <div>
          <div>
            <LogoIcon height="70" />
            <h4>
              KWARARAFA <br /> UNIVERSITY WUKARI
            </h4>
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
