import { ref, string } from "yup";

export const validator = {
  email: string()
    .email("Invalid email Address")
    .required("Email Address  is required"),
  firstName: string().required("First Name is required"),
  lastName: string().required("Last Name is required"),
  phone: string().required("phone is required"),
  password: string()
    .required("Password is required")
    .max(20, "Password must have a maximum length of 20 characters")
    .matches(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}/,
      "Password must have Upper case, Lower case and number "
    ),
  confirmPassword: string()
    .required("confirm password is required")
    .oneOf([ref("password")], "Passwords must match")
    .required("confirm password is required"),

  selectProgram: string().required("Program is required"),
  selectModeOfStudy: string().required("Mode of Study is required"),
  selectApplication: string().required("Application Batch is required"),
};
