interface RegisterResponse extends Response {
  data: any;
}

interface RegisterPayload {
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  programId: number;
  modeOfStudyId: number;
  applicationBatchId: number;
  programTypeId: number;
}

interface getAllProgramResponse {
  code: number;
  message: string;
  data: GetAllProgramPayload[];
}

interface GetAllProgramPayload {
  categoryCode: string;
  programTypeCode: string;
  programCategoryCode: null;
  code: string;
  name: string;
  description: string;
  requirements: string;
  duration: string;
  qualification: string;
  careerProspect: string;
  tuition: string;
  curriculum: string;
  scholarship: string;
  userStory: string;
  accreditation: string;
  id: number;
  created: string;
  createdBy: null;
  activeStatus: boolean;
}

interface modeOfStudyResponse extends getAllProgramResponse {
  data: getAllModeOfStudy[];
}

interface getAllModeOfStudy {
  id: number;
  name: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface applicationBatchResponse extends getAllProgramResponse {
  statusCode: number;
  message: string;
  data: getAllApplicationBatch[];
}

interface getAllApplicationBatch {
  id: number;
  batchName: string;
  sessionId: number;
  programId: number;
  lateStartDate: string;
  lateEndDate: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

interface programTypeResponse {
  code: number;
  message: string;
  data: getAllProgramType[];
}

interface getAllProgramType {
  name: string;
  id: number;
  created: string;
  createdBy: null;
  activeStatus: boolean;
}
