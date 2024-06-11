import styles from "./main.module.scss";
import { ReactComponent as Logo } from "../../assets/logo.svg";
import { ReactComponent as Upload } from "../../assets/upload.svg";
import Stepper from "../../components/stepper/stepper";
import { Form, Formik } from "formik";
import { Input, Select } from "../../custom";

const Onboarding = () => {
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
        currentStep={5}
      />
      <br />
      <div className={styles.card}>
        <section className={styles.section}>
          <h2>Personal Information</h2>
          <br />
          <p>All fields marked with a (*) are required.</p>
        </section>
        <hr />
        <div className={styles.section}>
          <section className={styles.upload}>
            <div>
              <p>Upload your passport photograph</p>
              <h5>
                <b>Requirements:</b>
              </h5>
              <ul>
                <li>Picture must be clear</li>
                <li>Max photo size 240kb</li>
                <li>Must not be older than 6 months</li>
              </ul>
            </div>
            <div className={styles.uploadCta}>
              <Upload />
              <div>
                <button>Upload Passport</button>
              </div>
            </div>
          </section>
          <br />
          <Formik initialValues={{}} onSubmit={() => {}}>
            <Form>
              <section className={styles.grid}>
                <Input
                  name="firstName"
                  label="First Name"
                  placeholder="First name"
                />
                <Input
                  name="middleName"
                  label="Middle Name"
                  placeholder="Middle name"
                />
                <Input
                  name="lastName"
                  label="Last Name"
                  placeholder="Last name"
                />
                <Select
                  name="gender"
                  label="Gender"
                  placeholder="Gender"
                  options={
                    <>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </>
                  }
                />
                <Input
                  name="maritalStatus"
                  label="Marital Status"
                  placeholder="Marital Status"
                />
                <Input
                  name="religion"
                  label="Religion"
                  placeholder="Religion"
                />
                <Input
                  name="phoneNumber"
                  label="Phone Number"
                  placeholder="Phone Number"
                />
                <Input
                  name="dob"
                  label="Date of Birth"
                  placeholder="Date of Birth"
                />
                <Input
                  name="stateOfOrigin"
                  label="State Of Origin"
                  placeholder="State Of Origin"
                />
                <Select name="lga" label="LGA" placeholder="LGA" />
              </section>
              <Input name="email" label="Email" placeholder="Enter email" />
              <Input
                type="textarea"
                name="email"
                label="Email"
                placeholder="Enter email"
              />
            </Form>
          </Formik>
        </div>
      </div>
    </main>
  );
};

export default Onboarding;
