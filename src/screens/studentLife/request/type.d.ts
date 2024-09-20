interface Response {
  statusCode: number;
  message: string;
}

interface StudentLife {
  id: number;
  title: string;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface StudentLifeResponse extends Response {
  data: StudentLife[];
}

interface StudentLife {
  id: number;
  title: string;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface AboutUs {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface OverViewResponse extends Response {
  data: Overview[];
}

interface Overview extends StudentLife {
  imageUrl: string;
}

interface SchoolSummaryResponse extends Response {
  data: SchoolSummary[];
}

interface SchoolSummary {
  id: number;
  title: string;
  figure: string;
  activeStatus: boolean;
  studentLifeId: number;
  isDeleted: boolean;
}

interface CampusExperienceResponse extends Response {
  data: CampusExperience[];
}

interface CampusExperience {
  id: number;
  title: string;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
  studentLifeId: number;
}

interface SupportGuidanceResponse extends Response {
  data: SupportGuidance[];
}

interface SupportGuidance {
  id: number;
  title: string;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
  studentLifeId: number;
}

interface CampusExperienceItemResponse {
  statusCode: number;
  message: string;
  data: CampusExperienceItem[];
}

interface CampusExperienceItem {
  id: number;
  campusExperienceId: number;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface FitnessAthleticsResponse {
  data: FitnessAthletics[];
}

interface FitnessAthletics extends CampusExperience {}
interface SupportGuidanceItemResponse extends Response {
  data: SupportGuidanceItem[];
}

interface SupportGuidanceItem extends StudentLife {
  supportGuidanceId: number;
}

interface StudentActivityResponse extends Response {
  data: StudentActivity[];
}

interface StudentActivity extends SupportGuidance {}

interface StudentActivityItemResponse extends Response {
  data: StudentActivityItem[];
}

interface StudentActivityItem extends AboutUs {
  studentActivityId: number;
}

interface FitnessAthleticsItemResponse extends Response {
  data: FitnessAthleticsItem[];
}

interface FitnessAthleticsItem {
  id: number;
  title: string;
  description: string;
  activeStatus: boolean;
  fitnessId: number;
  isDeleted: boolean;
}

interface FitnessAthleticsImageResponse extends Response {
  data: FitnessAthleticsImage[];
}

interface FitnessAthleticsImage {
  id: number;
  imagePath: string;
  image: null;
  fitnessId: number;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface CampusExperienceImageResponse extends Response {
  data: CampusExperienceImage[];
}

interface CampusExperienceImage {
  id: number;
  campusExperienceId: number;
  imageUrl: string;
  image: null;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface NewsAndEventResponse extends Response {
  data: NewsAndEvent[];
}

interface NewsAndEvent {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  activeStatus: boolean;
  isDeleted: boolean;
  created: string;
}
