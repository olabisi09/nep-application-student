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
}
