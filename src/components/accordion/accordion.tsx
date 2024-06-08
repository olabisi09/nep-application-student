import styles from "./accordion.module.scss";
import { ReactComponent as Arrow } from "../../assets/arrow.svg";

interface AccordionProps {
  title: string;
  children?: React.ReactNode;
}

const Accordion = ({ title, children }: AccordionProps) => {
  return (
    <details className={styles.details}>
      <summary className={styles.summary}>
        <p>{title}</p>
        <span className={styles.arrow}>
          <Arrow />
        </span>
      </summary>
      {children && <>{children}</>}
    </details>
  );
};

export default Accordion;
