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
  institution: string;
  discipline: string;
  grade: string;
  startDate: string;
  endDate: string;
  upload?: File | null; // If you have an upload field
}

interface InstitutionResponse {
  statusCode: number;
  message: string;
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