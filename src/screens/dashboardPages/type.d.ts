interface Institution {
  institutionName: string;
  discipline: string;
  cgpa: string;
  startDate: string;
  endDate: string;
  upload?: File | null;
}

interface InstitutionResponse extends Response {
  data: InstitutionData[];
}

interface InstitutionByIdResponse extends Response {
  data: InstitutionData;
}

interface InstitutionData {
  id: number;
  applicantId: string;
  institutionName: string;
  discipline: string;
  cgpa: string;
  startDate: string;
  endDate: string;
  certificateUrl: string;
  isDeleted: boolean;
}

interface DashboardStatusResponse extends Response {
  data: DashboardStatus;
}

interface DashboardStatus {
  isPersonalInfoSubmitted: boolean;
  isQualificationSubmitted: boolean;
  isInstitutionSubmitted: boolean;
  isWorkHistorySubmitted: boolean;
  isPaymentSubmitted: boolean;
  isAdmitted: boolean | null;
  canAcceptAdmission: boolean;
  hasAcceptedAdmission: boolean;
  canPayAcceptanceFee: boolean;
  hasPaidAcceptanceFee: boolean;
}

interface NyscUploadResponse {
  data: NyscUpload;
}

interface NyscUpload {
  id: number;
  applicantId: string;
  nyscUrl: string;
  isActive: boolean;
}

interface Payment {
  paymentHistoryId: number;
  applicantId: string;
  customerEmail: string;
  customerPhone: string;
  merchantReference: string;
  fullName: string;
  paymentChannel: string;
  paymentDate: string;
  amount: number;
  paymentReference: string;
  paymentStatus: string;
  category: string;
  totalAmount: number;
  discountAmount: number;
  couponCode: string;
}
