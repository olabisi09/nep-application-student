import { App } from "antd";
import { Form, Formik, FormikValues } from "formik";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQueries } from "@tanstack/react-query";
import * as Yup from "yup";

import { Button, Card, Input, Select } from "../../custom";
import styles from "./styles.module.scss";
import {
  getAllApplicationBatch,
  getAllModeOfStudy,
  getAllPrograms,
  registerUser,
} from "../../utils/auth_request";
import { validator } from "../../utils/validator";
import { routes } from "../../routes";
import { getAllProgramTypes } from "../../utils/request";

const Register = () => {
  const { notification } = App.useApp();
  const navigate = useNavigate();
  const { programTypeId, departmentId } = useParams();

  const registerMutation = useMutation({
    mutationKey: ["register"],
    mutationFn: registerUser,
  });

  const handleRegister = async (values: FormikValues) => {
    const payload: RegisterPayload = {
      email: values.email,
      firstName: values.firstName,
      lastName: values.lastName,
      phoneNumber: values.phone,
      password: values.password,
      confirmPassword: values.confirmPassword,
      programId: Number(departmentId),
      modeOfStudyId: values.selectModeOfStudy,
      applicationBatchId: values.selectApplication,
      programTypeId: Number(programTypeId),
    };

    try {
      await registerMutation.mutateAsync(payload, {
        onSuccess: (data) => {
          notification.success({
            message: "Success",
            description: data?.message,
          });

          navigate(`${routes.auth.verifyEmail}?email=${values.email}`);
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

  const queries = useQueries({
    queries: [
      {
        queryKey: ["get-application-batch"],
        queryFn: getAllApplicationBatch,
        retry: 1,
      },

      {
        queryKey: ["get-mode-of-study"],
        queryFn: getAllModeOfStudy,
        retry: 1,
      },
      {
        queryKey: ["get-programs"],
        queryFn: getAllPrograms,
        retry: 1,
      },
      {
        queryKey: ["get-programsTypes"],
        queryFn: getAllProgramTypes,
        retry: 1,
      },
    ],
  });

  const applicationBatchDataQuery = queries[0];
  const modeOfStudyDataQuery = queries[1];
  const programDataQuery = queries[2];
  const programTypeQuery = queries[3];

  const applicationBatchData = applicationBatchDataQuery?.data?.data ?? [];
  const modeOfStudyData = modeOfStudyDataQuery?.data?.data ?? [];
  const programData = programDataQuery?.data?.data ?? [];

  const programTypeData = programTypeQuery?.data?.data ?? [];

  // const programTypeOptions = programTypeData?.map((item) => (
  //   <option key={item?.id} value={item.id}>
  //     {item.name}
  //   </option>
  // ));

  const findProgramType = programTypeData?.find(
    (item) => item?.id === Number(programTypeId)
  );

  const findDepartment = programData?.find(
    (item) => item?.id === Number(departmentId)
  );

  const applicationBatchOptions = applicationBatchData?.map((item) => (
    <option key={item?.id} value={item.id}>
      {item.batchName}
    </option>
  ));

  const modeOfStudyOptions = modeOfStudyData?.map((item) => (
    <option key={item?.id} value={item?.id}>
      {item?.name}
    </option>
  ));

  // const programOptions = programData?.map((item) => (
  //   <option key={item?.id} value={item?.id}>
  //     {item?.name}
  //   </option>
  // ));

  const validationSchema = Yup.object().shape({
    email: validator.email,
    firstName: validator.firstName,
    lastName: validator.lastName,
    phone: validator.phone,
    password: validator.password,
    confirmPassword: validator.confirmPassword,
    selectProgram: validator.selectProgram,
    selectModeOfStudy: validator.selectModeOfStudy,
    selectApplication: validator.selectApplication,
    programType: validator.selectProgramType,
  });

  const handleBackNavigation = () => {
    navigate(-1);
  };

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
                    selectApplication: "",
                    selectModeOfStudy: "",
                    selectProgram: findDepartment?.name ?? "",
                    programType: findProgramType?.name ?? "",
                  }}
                  onSubmit={(values, resetForm) => {
                    handleRegister(values);
                  }}
                  enableReinitialize={true}
                  validationSchema={validationSchema}
                >
                  {({ handleChange }) => {
                    return (
                      <Form>
                        <div className={styles.formStyle}>
                          <Select
                            name="selectApplication"
                            placeholder="Select Application Batch"
                            label="Select Application Batch:"
                            options={applicationBatchOptions}
                            onChange={handleChange}
                          />

                          <Input name="firstName" label="First Name:" />
                          <Input name="lastName" label="Last Name:" />
                          <Input name="email" label="Email:" />
                          <Input name="phone" label="Phone Number:" />
                          <Input
                            type="password"
                            name="password"
                            label="Password:"
                          />
                          <Input
                            name="confirmPassword"
                            label="Confirm Password:"
                            type="password"
                          />

                          <Select
                            label="Select Mode of Study:"
                            name="selectModeOfStudy"
                            placeholder="Select Mode Of Study"
                            options={modeOfStudyOptions}
                            onChange={handleChange}
                          />

                          {/* <Select
                            name="programType"
                            placeholder="Select Program Type"
                            label="Select Program Type:"
                            options={programTypeOptions}
                            onChange={handleChange}
                          /> */}

                          <Input
                            name="programType"
                            label="Program Type"
                            readOnly
                            disabled
                          />
                          <Input
                            name="selectProgram"
                            label="Department"
                            readOnly
                            disabled
                          />

                          {/* <Select
                            label="Select Program:"
                            name="selectProgram"
                            placeholder="Select Program"
                            options={programOptions}
                            onChange={handleChange}
                          /> */}
                        </div>

                        <div>
                          <div className={styles.buttonGroup}>
                            <Button
                              type="submit"
                              text="REGISTER"
                              disabled={registerMutation.isPending}
                              isLoading={registerMutation?.isPending}
                            />

                            <Button
                              type="button"
                              text="BACK"
                              onClick={handleBackNavigation}
                            />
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
            <Link to={routes.auth.login}>
              <p>Already have an account? Login</p>
            </Link>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Register;
