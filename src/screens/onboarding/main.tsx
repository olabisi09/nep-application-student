import styles from "./main.module.scss";
import { ReactComponent as Logo } from "../../assets/logo.svg";
import Stepper from "../../components/stepper/stepper";
import { useCallback, useState } from "react";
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
  const [activeStep, setActiveStep] = useState(Number(pageIndex));
  // const isFinalStep = activeStep === 5;
  const nextStep = () => setActiveStep((prev) => (prev < 5 ? prev + 1 : prev));
  const prevStep = () => setActiveStep((prev) => (prev > 1 ? prev - 1 : prev));

  const handlePrevState = useCallback(() => {
    prevStep();
  }, []);

  const handleNextState = useCallback(() => {
    nextStep();
  }, []);

  const steps = () => {
    switch (activeStep) {
      case 1:
        return <PersonalInfo onNextClick={nextStep} />;
      case 2:
        return (
          <Qualification
            onNextClick={handleNextState}
            onPrevClick={handlePrevState}
          />
        );
      case 3:
        return (
          <Institution
            onNextClick={handleNextState}
            onPrevClick={handlePrevState}
          />
        );
      case 4:
        return (
          <WorkHistory
            onNextClick={handleNextState}
            onPrevClick={handlePrevState}
          />
        );
      case 5:
        return <Review onPrevClick={handlePrevState} />;
      default:
        return <PersonalInfo onNextClick={handleNextState} />;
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
        currentStep={activeStep}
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
