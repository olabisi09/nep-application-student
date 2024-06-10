import { Form, Formik } from "formik";
import { Button, Card, Input } from "../../custom";
import styles from "./style.module.scss";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <section className={styles.container}>
      <div>
        <Card>
          <div className={styles.cardChild}>
            <div>
              <h3>Welcome to our portal</h3>
              <p>Login as a Returning Applicant</p>
            </div>

            <div>
              <div>
              <Formik initialValues={{}} onSubmit={() => {}}>
                {(props) => {
                  return (
                    <Form>
                      <div className={styles.formStyle}>
                        <Input name="userId" label="User Id:" isRow />
                        <Input name="password" label="Password:" isRow />
                      </div>

                      <div>
                        <div>
                          <Button text="LOG-IN" />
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
              <p>Forgot Password</p>
            </Link>
            <Link to="">
              <p>Don't have an account? Create One</p>
            </Link>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Login;
