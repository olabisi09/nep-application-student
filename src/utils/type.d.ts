interface UserData {
  token: string;
  applicantId: string;
  isNewUser: any;
  programType: string;
  programTypeId: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNo: string;
  applicationName: string;
  sessionId: number;
  amount?: number;
  applicationBatchId?: number;
  earlyApplicationAmount?: number;
  lateApplicationAmount?: number;
  isPersonalInfoSubmitted?: boolean;
  isqualificationSubmitted?: boolean;
  isworkhistorySubmitted?: boolean;
  iInstitutionSubmitted?: boolean;
  isPaymentSubmitted?: boolean;
  applicationStartDate?: string;
  applicationEndDate?: string;
  lateApplicationStartDate?: string;
  lateApplicationEndDate?: string;
  isPaymentSubmitted?: boolean;
  programName?: string;
  modeOfStudyName?: string;
  isPersonalInfoSubmitted?: boolean;
  isqualificationSubmitted?: boolean;
  isworkhistorySubmitted?: boolean;
  iInstitutionSubmitted?: boolean;
  institutionShortName?: string;
  applicationNumber?: string;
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

interface DisplayTabResponse extends Response {
  data: DisplayTab[];
}

interface DisplayTab {
  id: number;
  batchId: number;
  tabId: number;
  tabNumber: number;
  tabName: string;
  batchName: string;
  sessionId: number;
  sessionName: string;
  isActive: boolean;
}

interface DisplayTabPayload {
  sessionId: number;
  batchName: string;
  programType: number;
}

interface CouponDiscountPayload {
  couponCode: string;
  applicantId: string;
  institutionShortName?: string;
}

interface APIResponse<T> {
  code: number;
  message: string;
  data: T;
}

interface CouponDiscount {
  totalAmount: number;
  discountedAmount: number;
  discountAmount: number;
}

interface AcceptOfferPayload {
  applicantId: string;
  decision: 1 | 2; // 1 for accept, 2 for reject
  rejectionReason?: string;
}
