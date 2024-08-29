import { Input, Select } from "../../custom";
import { ReactComponent as Upload } from "../../assets/upload.svg";
import styles from "./styles.module.scss";
import { Form, Formik } from "formik";
import OnboardingButtonGroup from "./onboardingButtonGroup";
import { FC } from "react";

interface ComponentProps {
  onClick: () => void;
}

const PersonalInfo: FC<ComponentProps> = ({ onClick }) => {
  return (
    <>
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
          {() => {
            return (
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

                <div className={styles.noGrid}>
                  <Input name="email" label="Email" placeholder="Enter email" />
                  <Input
                    type="textarea"
                    name="address"
                    label="Address"
                    placeholder="Enter address"
                  />
                </div>

                <section className={styles.grid}>
                  <Input
                    name="country"
                    label="Country"
                    placeholder="Enter country"
                  />
                  <Input name="city" label="City" placeholder="City" />
                  <Input
                    name="zipCode"
                    label="Zip Code"
                    placeholder="Enter zip code"
                  />
                  <Select
                    name="disability"
                    label="Disability"
                    placeholder="Enter isability"
                  />
                </section>

                <div className={styles.noGrid}>
                  <Input
                    type="textarea"
                    name="description"
                    label="Describe in details"
                    placeholder="Type here..."
                  />
                </div>

                <OnboardingButtonGroup onClick={onClick} />
              </Form>
            );
          }}
        </Formik>
      </div>
    </>
  );
};

export default PersonalInfo;
