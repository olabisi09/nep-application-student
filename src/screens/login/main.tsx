import { Form, Formik, FormikValues } from "formik";
import { Button, Card, Input } from "../../custom";
import styles from "./style.module.scss";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../studentLife/request";
import { Value } from "sass";
import { App } from "antd";

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email Address")
    .required("Email Address  is required"),
  password: Yup.string()
    .required("Password is required")
    .max(20, "Password must have a maximum length of 20 characters"),
});

const Login = () => {
  const { notification } = App.useApp();
  const navigate = useNavigate();

  const LoginMutation = useMutation({
    mutationKey: ["login"],
    mutationFn: loginUser,
  });

  const handleLogin = async (
    values: FormikValues
    // resetForm: () => void
  ) => {
    const payload: LoginPayload = {
      email: values.email,
      password: values.password,
    };
    try {
      await LoginMutation.mutateAsync(payload, {
        onSuccess: (data) => {
          notification.success({
            message: "Success",
            description: data?.message,
          });

          navigate("");
          // resetForm();
        },
      });
    } catch (error: any) {
      notification.error({
        message: "Error",
        description: error?.response?.data?.message,
      });
    }
  };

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
                <Formik
                  initialValues={{
                    email: "",
                    password: "",
                  }}
                  validationSchema={validationSchema}
                  onSubmit={(values) => {
                    handleLogin(values);
                  }}>
                  {(props) => {
                    return (
                      <Form>
                        <div className={styles.formStyle}>
                          <Input name="email" label="Email:" isRow />
                          <Input name="password" label="Password:" isRow />
                        </div>

                        <div>
                          <div>
                            <Button
                              text="LOG-IN"
                              type="submit"
                              disabled={LoginMutation?.isPending}>
                              {LoginMutation?.isPending
                                ? "Logging-in"
                                : "Log-In"}
                            </Button>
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
            <Link to="/register">
              <p>Don't have an account? Create One</p>
            </Link>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Login;
