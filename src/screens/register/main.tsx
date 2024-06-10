import { Form, Formik } from "formik";
import { Button, Card, Input } from "../../custom";
import styles from "./styles.module.scss";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <section className={styles.container}>
      <div>
        <Card>
          <div className={styles.cardChild}>
            <div>
              <h3>Welcome to our portal</h3>
              <p>To Register please enter your information below</p>
            </div>

            <div>
              <div>
                <Formik initialValues={{}} onSubmit={() => {}}>
                  {(props) => {
                    return (
                      <Form>
                        <div className={styles.formStyle}>
                          <Input name="firstName" label="First Name:" />
                          <Input name="lastName" label="Last Name:" />
                          <Input name="email" label="Email:" />
                          <Input name="password" label="Password:" />
                          <Input
                            name="confirmPassword"
                            label="Confirm Password:"
                          />
                        </div>

                        <div>
                          <div>
                            <Button text="SIGN-UP" />
                          </div>
                        </div>
                      </Form>
                    );
                  }}
                </Formik>
              </div>
            </div>
          </div>

          <div className={styles.footer}>
            <Link to="">
              <p>Forgot Password?</p>
            </Link>
            <Link to="">
              <p>Already have an account? Login</p>
            </Link>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Register;
