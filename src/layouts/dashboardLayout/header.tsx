import styles from "./dashboardLayout.module.scss";
import { ReactComponent as Menu } from "../../assets/menu.svg";
import { ReactComponent as Avatar } from "../../assets/avatar.svg";

const Header = ({ handleOpenSidebar }: { handleOpenSidebar: () => void }) => {
  return (
    <header className={styles.header}>
      <section className={styles.headerMenuGroup}>
        <button onClick={handleOpenSidebar} className={styles.menuBtn}>
          <Menu />
        </button>
      </section>

      <section className={styles.headerGroup}>
        <Avatar className={styles.avatar} />
      </section>
    </header>
  );
};

export default Header;
