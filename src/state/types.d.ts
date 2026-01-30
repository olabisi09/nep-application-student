// where all the types and interfaces go...every last one of them!
interface Subject {
  id: number;
  qualificationId: number;
  subject: string;
  grade: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface Qualification {
  id: number;
  applicantId: string;
  qualificationType: string;
  examNumber: string;
  subjects: Subject[];
  certificateiUrl: string;
  isDeleted: boolean;
}

interface Institution {
  institutionName: string;
  discipline: string;
  cgpa: string;
  startDate: string;
  endDate: string;
}

interface BioData {
  firstName: string;
  middleName: string;
  lastName: string;
  gender: string;
  maritalStatus: string;
  religion: string;
  dob: string;
  phoneNumber: string;
  stateOfOrigin: string;
  lga: string;
  email: string;
  address: string;
  country: string;
  city: string;
  zipCode: string;
  disability: string;
  description: string;
}

interface WorkHistory {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
}
