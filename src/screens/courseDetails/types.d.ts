interface GenericResponse {
  statusCode: number;
  message: string;
}

interface ReadMoreProgrammeResponse extends GenericResponse {
  data: ReadMoreProgramme;
}

interface ReadMoreProgramme {
  id: number;
  readmoreId: number;
  description: string;
  duration: string;
  academicSessionId: number;
  academicSessionName: null;
  activeStatus: boolean;
  programName: string;
  sessionIntake: string;
}

interface CourseOverviewResponse extends GenericResponse {
  data: CourseOverview;
}

interface CourseOverview {
  id: number;
  readMoreId: number;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
  programName: string;
}

interface CareerProspectResponse extends GenericResponse {
  data: CareerProspect;
}

interface CareerProspect {
  id: number;
  readMoreId: number;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
  programName: string;
}

interface CareerProspectItemResponse extends GenericResponse {
  data: CareerProspectItem[];
}

interface CareerProspectItem {
  id: number;
  careerProspectId: number;
  title: string;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface ScholarshipResponse extends GenericResponse {
  data: Scholarship;
}

interface Scholarship {
  id: number;
  readmoreId: number;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
  programName: string;
}

interface TestimonialResponse extends GenericResponse {
  data: Testimonial;
}

interface Testimonial {
  id: number;
  readMoreId: number;
  description: string;
  isDeleted: boolean;
  activeStatus: boolean;
  imageUrl: string;
  programName: string;
}

interface AccreditationResponse extends GenericResponse {
  data: Accreditation;
}

interface Accreditation extends CareerProspect {}

interface TuitionResponse extends GenericResponse {
  data: Tuition;
}

interface Tuition {
  id: number;
  readmoreId: number;
  description: string;
  activeStatus: boolean;
  programName: string;
}

// interface ApplicationFeeResponse extends GenericResponse {
//   data: ApplicationFee;
// }

// interface ApplicationFee {
//   id: number;
//   modeOfStudyId: number;
//   modeOfStudy: string;
//   program: string;
//   programId: number;
//   fullTimeAmount: number;
//   partTimeAmount: number;
//   applicationBatchId: number;
//   applicationBatchName: string;
//   activeStatus: boolean;
//   isDeleted: boolean;
// }

interface CurriculumResponse extends GenericResponse {
  data: Curriculum[];
}

interface Curriculum {
  id: number;
  readmoreId: number;
  levelId: number;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
  programName: string;
  levelName: string;
}

interface AdmissionReqResponse extends GenericResponse {
  data: AdmissionReq;
}

interface AdmissionReq {
  id: number;
  readMoreId: number;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
  programName: string;
  modeOfStudyId: number;
  modeOfStudyName: null;
}

interface AdmissionReqDetailsResponse extends GenericResponse {
  data: AdmissionReqDetails[];
}

interface AdmissionReqDetails {
  id: number;
  name: string;
  admissionRequirementId: number;
  description: string;
  noOfSittings: null;
  activeStatus: boolean;
  programName: null;
  programTypeId: number;
  programTypeName: string;
  isDeleted: boolean;
}

interface TuitionYearResponse extends GenericResponse {
  data: TuitionYear[];
}

interface TuitionYear {
  id: number;
  tuitionId: number;
  levelId: number;
  feeDescription: string;
  isActive: boolean;
  isDeleted: boolean;
  levelName: string;
}

interface ApplicationFeeResponse extends GenericResponse {
  data: ApplicationFee[];
}

interface ApplicationFee {
  id: number;
  modeOfStudyId: number;
  modeOfStudy: string;
  program: string;
  programId: number;
  amount: number;
  applicationBatchId: number;
  applicationBatchName: string;
  activeStatus: boolean;
  programTypeId: number;
  programTypeName: string;
  isDeleted: boolean;
}