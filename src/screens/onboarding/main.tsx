import styles from "./main.module.scss";
import { ReactComponent as Logo } from "../../assets/logo.svg";
import Stepper from "../../components/stepper/stepper";
import {
  Institution,
  PersonalInfo,
  Qualification,
  Review,
  WorkHistory,
} from "../../components/onboardingSteps";
import { useAtomValue } from "jotai";
import { pageIndexAtom, userAtom } from "../../utils/store";
import { getProgramType } from "../../utils";

const Onboarding = () => {
  const pageIndex = useAtomValue(pageIndexAtom);
  const user = useAtomValue(userAtom);
  
  const steps = () => {
    switch (Number(pageIndex)) {
      case 1:
        return <PersonalInfo onClose={() => {}} />;
      case 2:
        return <Qualification />;
      case 3:
        return <Institution />;
      case 4:
        return <WorkHistory />;
      case 5:
        return <Review />;
      default:
        return <PersonalInfo onClose={() => {}} />;
    }
  };

  const stepperList = [
    "Bio-data",
    "Institution",
    "Work History",
    "Review",
    "Payment",
  ];

  const updatedStepperList = stepperList?.map((item) =>
    item === "Institution" && getProgramType(user.programType, "bsc")
      ? "Qualification"
      : item
  );  

  return (
    <main className={styles.onboarding}>
      <nav className={styles.nav}>
        <Logo />
      </nav>
      <hr className={styles.divider} />
      <br />
      <Stepper titles={updatedStepperList} noOfSteps={5} currentStep={Number(pageIndex)} />
      <br />

      <div className={styles.card}>
        {steps()}
        <br />
      </div>
    </main>
  );
};

export default Onboarding;
