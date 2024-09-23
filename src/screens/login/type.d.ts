interface LoginResponse {
  statusCode: number;
  message: string;
  data: LoginData;
}

interface LoginData {
  token: string;
  expiration: string;
  role: string[];
  isNewApplicant: null;
  isNewUser: boolean;
  email: null;
  applicantId: string;
  programTypeName: string;
}

interface LoginPayload {
  email: string;
  password: string;
}
