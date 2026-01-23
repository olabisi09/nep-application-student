interface Response {
  statusCode: number;
  message: string;
}

interface CountryResponse extends Response {
  data: Country[];
}

interface Country {
  id: number;
  countryName: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface StateResponse extends Response {
  data: State[];
}

interface State {
  id: number;
  stateName: string;
  countryId: number;
  activeStatus: boolean;
  isDeleted: boolean;
  countryName: string;
}

interface MaritalStatusResponse extends Response {
  data: MaritalStatus[];
}

interface MaritalStatus {
  id: number;
  statusName: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface Institution {
  institutionName: string;
  discipline: string;
  cgpa: string;
  startDate: string;
  endDate: string;
  upload?: File | null; // If you have an upload field
}

interface InstitutionResponse extends Response {
  data: InstitutionData[];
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

interface WorkHistory {
  company: string;
  position: string;
  currentJob: boolean;
  startDate: string;
  endDate: string;
  upload: File | null;
}

interface WorkHistoryResponse extends Response {
  data: WorkHistoryData[];
}

interface WorkHistoryByIdResponse extends Response {
  data: WorkHistoryData;
}

interface WorkHistoryData {
  id: number;
  applicantId: string;
  companyName: string;
  position: string;
  startDate: string;
  endDate: string;
  isCurrentJob: boolean;
  employmentUrl: string;
  isDeleted: boolean;
}

interface QualificationResponse extends Response {
  data: QualificationData[];
}

interface QualificationData {
  id: number;
  applicantId: string;
  qualificationType: string;
  examNumber: string;
  subjects: Subject[];
  certificateiUrl: string;
  isDeleted: boolean;
}

interface Subject {
  id: number;
  qualificationId: number;
  subject: string;
  grade: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface DisabilityResponse extends Response {
  data: DisabilityData[];
}

interface DisabilityData {
  id: number;
  name: string;
  isActive: boolean;
}

interface ReligionResponse extends Response {
  data: Religion[];
}

interface Religion {
  id: number;
  name: string;
  isActive: boolean;
}

interface NYSCUpload {
  nyscUpload: File | null;
}

interface LGAResponse extends Response {
  data: LGA[];
}

interface LGA {
  id: number;
  stateId: number;
  lgaName: string;
  activeStatus: boolean;
  stateName: string;
  isDeleted: boolean;
}

interface PersonalInfoResponse extends Response {
  data: PersonalInfo;
}

interface PersonalInfo {
  id: number;
  applicantId: string;
  applicationNumber: string;
  fName: string;
  mNane: string;
  lName: string;
  gender: string;
  genderId: number;
  maritalStatus: string;
  maritalStatusId: number;
  countryId: number;
  countryName: string;
  religion: string;
  religionId: number;
  phoneNo: string;
  dateOfBirth: string;
  lga: string;
  lgaId: number;
  stateOfOrigin: string;
  stateOfOriginId: number;
  address: string;
  email: string;
  zipCode: number;
  disability: string;
  disabilityId: number;
  describeDisability: null;
  imageUrl: string;
  isActive: boolean;
  title: string;
  titleId: number;
  city: string;
  nextOfKinFName: null;
  nextOfKinLName: null;
  nextOfKinAdress: null;
  nextOfKinPhoneNo: null;
  relationshipWithNextOfKin: null;
  institutionShortName: null;
}

interface ProcessPaymentPayload {
  amount: number;
  redirectUrl: string;
  applicantId: string;
  couponCode?: string;
}

interface GenderResponse extends Response {
  data: Gender[];
}

interface Gender {
  id: number;
  genderName: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface TitleResponse extends Response {
  data?: Title[];
}

interface Title {
  id: number;
  titleName: string;
  activeStatus: boolean;
  isDeleted: boolean;
}
