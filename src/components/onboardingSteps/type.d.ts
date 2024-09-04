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

interface DisabilityResponse extends Response {
  data: DisabilityData[];
}

interface getDisability {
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
