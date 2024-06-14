import styles from "./main.module.scss";
import { ReactComponent as Logo } from "../../assets/logo.svg";
import Stepper from "../../components/stepper/stepper";
import { Form, Formik } from "formik";
import { Button } from "../../custom";
import PersonalInfo from "../../components/onboardingSteps/personalInfo";
import { useState } from "react";
import Qualification from "../../components/onboardingSteps/qualification";
import * as Yup from "yup";
import Institution from "../../components/onboardingSteps/institution";
import Review from "../../components/onboardingSteps/review";

const Onboarding = () => {
  const [activeStep, setActiveStep] = useState(4);
  const isFinalStep = activeStep === 5;
  const nextStep = () => setActiveStep((prev) => (prev < 4 ? prev + 1 : prev));
  const prevStep = () => setActiveStep((prev) => (prev > 1 ? prev - 1 : prev));

  const validationRules = [
    Yup.object().shape({
      // uncomment when it's time for API integration
      // firstName: Yup.string().required("required"),
      // middleName: Yup.string().required("required"),
      // lastName: Yup.string().required("required"),
      // gender: Yup.string().required("required"),
      // maritalStatus: Yup.string(),
      // religion: Yup.string().required("required"),
      // dob: Yup.string().required("required"),
      // phoneNumber: Yup.string().required("required"),
      // stateOfOrigin: Yup.string().required("required"),
      // lga: Yup.string().required("required"),
      // email: Yup.string().required("required"),
      // address: Yup.string().required("required"),
      // country: Yup.string().required("required"),
      // city: Yup.string().required("required"),
      // zipCode: Yup.string().required("required"),
      // disability: Yup.string().required("required"),
      // description: Yup.string().required("required"),
    }),
    Yup.object().shape({
      qualificationType: Yup.string(),
      examNumber: Yup.string(),
      subject: Yup.string(),
      grade: Yup.string(),
      uploadCertificate: Yup.mixed()
        .notRequired()
        .test("is a pdf", "file must be a pdf", (value: any) => {
          if (value) {
            const supportedFormats = ["pdf"];
            return supportedFormats.includes(value?.split(".").pop());
          }
          return true;
        }),
    }),
  ];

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
          firstName: "",
          middleName: "",
          lastName: "",
          gender: "",
          maritalStatus: "",
          religion: "",
          dob: "",
          phoneNumber: "",
          stateOfOrigin: "",
          lga: "",
          email: "",
          address: "",
          country: "",
          city: "",
          zipCode: "",
          disability: "",
          description: "",
          qualificationType: "",
          examNumber: "",
          subject: "",
          grade: "",
          certificate: "",
        }}
        onSubmit={() => {
          if (isFinalStep) {
            console.log("form submitted");
          } else {
            console.log("next step");
            nextStep();
          }
        }}
        validationSchema={validationRules[activeStep - 1]}
      >
        {() => (
          <Form>
            <div className={styles.card}>
              {steps()}
              <br />
              <div className={styles.buttonGroup}>
                <Button type="button" onClick={prevStep} text="Previous" />
                <Button type="submit" text="Save & Continue" />
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </main>
  );
};

export default Onboarding;
