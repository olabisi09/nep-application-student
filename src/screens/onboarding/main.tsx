import styles from "./main.module.scss";
import { ReactComponent as Logo } from "../../assets/logo.svg";
import Stepper from "../../components/stepper/stepper";
import { Form, Formik } from "formik";
import { Button } from "../../custom";
import PersonalInfo from "../../components/onboardingSteps/personalInfo";
import { useState } from "react";
import Qualification from "../../components/onboardingSteps/qualification";
import Institution from "../../components/onboardingSteps/institution/institution";
import Review from "../../components/onboardingSteps/review";

const Onboarding = () => {
  const [activeStep, setActiveStep] = useState(4);
  const nextStep = () => setActiveStep((prev) => (prev < 4 ? prev + 1 : prev));
  const prevStep = () => setActiveStep((prev) => (prev > 1 ? prev - 1 : prev));

  const steps = () => {
    switch (activeStep) {
      case 1:
        return <PersonalInfo />;
      case 2:
        return <Qualification />;
      case 3:
        return <Institution />;
      case 4:
        return <Review />;
      default:
        return <PersonalInfo />;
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
      <Formik
        initialValues={{
          subjects: [
            {
              subject: "",
              grade: "",
            },
          ],
          institution: [{}],
        }}
        onSubmit={() => {}}
      >
        {({ values }) => (
          <Form>
            <div className={styles.card}>
              {steps()}
              <br />
              <div className={styles.buttonGroup}>
                <Button onClick={prevStep} text="Previous" />
                <Button onClick={nextStep} text="Save & Continue" />
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </main>
  );
};

export default Onboarding;
