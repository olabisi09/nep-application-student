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
import { pageIndexAtom } from "../../utils/store";

const Onboarding = () => {
  const pageIndex = useAtomValue(pageIndexAtom);
  // const [activeStep, setActiveStep] = useState(Number(currPage));
  // const isFinalStep = activeStep === 5;
  // const nextStep = () => setActiveStep((prev) => (prev < 5 ? prev + 1 : prev));
  // const prevStep = () => setActiveStep((prev) => (prev > 1 ? prev - 1 : prev));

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

  return (
    <main className={styles.onboarding}>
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
        currentStep={Number(pageIndex)}
      />
      <br />

      <div className={styles.card}>
        {steps()}
        <br />
      </div>
    </main>
  );
};

export default Onboarding;
