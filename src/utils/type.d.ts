interface UserData {
  token: string;
  applicantId: string;
  isNewUser: any;
  programType: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNo: string;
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

interface EventData {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  activeStatus: boolean;
  isDeleted: boolean;
  created: string;
  eventDate: string;
}

interface GradeResponse {
  statusCode: number;
  message: string;
  data: Grade[];
}

interface Grade {
  id: number;
  grade: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface SubjectResponse {
  statusCode: number;
  message: string;
  data: Subject[];
}

interface Subject {
  id: number;
  subject: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface SubjectPayload {
  id: number;
  // qualificationId: number;
  subject: string;
  grade: string;
  activeStatus: boolean;
  // isDeleted: boolean;
  applicantId: string;
}

interface SubjectByApplicantResponse {
  statusCode: number;
  message: string;
  data: SubjectByApplicant[];
}

interface SubjectByApplicant {
  id: number;
  qualificationId: number;
  subject: string;
  grade: null;
  activeStatus: boolean;
  isDeleted: boolean;
  applicantId: string;
}

interface DeleteSubjectPayload {
  id: number;
  applicantId: string;
}
