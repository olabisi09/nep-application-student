interface UserData {
  token: string;
  applicantId: string;
  isNewUser: boolean;
  programType: string;
}

interface ForgotPasswordPayload {
  email: string;
  isAdmin: boolean;
  path: string;
}

interface ResetPasswordPayload {
  password: string;
  confirmPassword: string;
  email: string;
  token: string;
}