import styles from "./main.module.scss";
import { ReactComponent as Logo } from "../../assets/logo.svg";
import Stepper from "../../components/stepper/stepper";

const Onboarding = () => {
  return (
    <main>
      <nav className={styles.nav}>
        <Logo />
      </nav>
      <hr className={styles.divider} />
      <br />
      <Stepper
        titles={[
          "Bio-data",
          "Institution",
          "Work History",
          "Review",
          "Payment",
        ]}
        noOfSteps={5}
        currentStep={5}
      />
    </main>
  );
};

export default Onboarding;
