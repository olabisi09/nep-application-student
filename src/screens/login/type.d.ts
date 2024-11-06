interface LoginResponse {
  statusCode: number;
  message: string;
  data: LoginData;
}

interface LoginData {
  token: string;
  expiration: string;
  role: null;
  amount: number;
  applicationBatchId: number;
  applicationName: string;
  modeOfStudyId: number;
  programId: number;
  modeOfStudyName: string;
  programName: string;
  isNewUser: boolean;
  email: string;
  applicantId: string;
  programTypeName: string;
  programTypeId: null;
  applicationNumber: string;
  isAdmin: boolean;
  fName: string;
  phoneNo: string;
  lName: string;
  sessionId: number;
}

interface LoginPayload {
  email: string;
  password: string;
}
