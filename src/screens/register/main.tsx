import { Form, Formik, FormikValues } from "formik";
import { Button, Card, Input } from "../../custom";
import styles from "./styles.module.scss";
import { Link, useNavigate } from "react-router-dom";
import { App } from "antd";
import { useMutation } from "@tanstack/react-query";
import api from "../../utils/api";
import * as Yup from "yup";
import { registerUser } from "../studentLife/request";

const Register = () => {
  const { notification } = App.useApp();
  const navigate = useNavigate();

  const RegisterMutation = useMutation({
    mutationKey: ["register"],
    mutationFn: registerUser,
  });
  const handleRegister = async (
    values: FormikValues
    // resetForm: () => void
  ) => {
    const payload: RegisterPayload = {
      email: values.email,
      firstName: values.firstName,
      lastName: values.lastName,
      phoneNumber: values.phone,
      password: values.password,
      confirmPassword: values.confirmPassword,
    };
    try {
      await RegisterMutation.mutateAsync(payload, {
        onSuccess: (data) => {
          notification.success({
            message: "Success",
            description: data?.message,
          });

          navigate("/login");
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
  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email("Invalid email Address")
      .required("Email Address  is required"),
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
    phone: Yup.string().required("phone is required"),
    password: Yup.string()
      .required("Password is required")
      .max(20, "Password must have a maximum length of 20 characters")
      .matches(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}/,
        "Password must have Upper case, Lower case and number "
      ),
    confirmPassword: Yup.string()
      .required("confirm password is required")
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("confirm password is required"),
  });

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
                <Formik
                  initialValues={{
                    email: "",
                    firstName: "",
                    phone: "",
                    lastName: "",
                    password: "",
                    confirmPassword: "",
                  }}
                  onSubmit={(values, resetForm) => {
                    handleRegister(values);
                  }}
                  enableReinitialize={true}
                  validationSchema={validationSchema}>
                  {(props) => {
                    return (
                      <Form>
                        <div className={styles.formStyle}>
                          <Input name="firstName" label="First Name:" />
                          <Input name="lastName" label="Last Name:" />
                          <Input name="email" label="Email:" />
                          <Input name="phone" label="Phone Number:" />
                          <Input
                            // type="password"
                            name="password"
                            label="Password:"
                          />
                          <Input
                            name="confirmPassword"
                            label="Confirm Password:"
                            // type="password"
                          />
                        </div>

                        <div>
                          <div>
                            <Button
                              type="submit"
                              text="SIGN-UP"
                              disabled={RegisterMutation.isPending}>
                              {RegisterMutation?.isPending
                                ? "SIGNING-UP"
                                : "SIGN-UP"}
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
              <p>Forgot Password?</p>
            </Link>
            <Link to="/login">
              <p>Already have an account? Login</p>
            </Link>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Register;
