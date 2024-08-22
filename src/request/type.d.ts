interface AboutUs {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface StudentLifeResponse {
  statusCode: number;
  message: string;
  data: StudentLife[];
}

interface StudentLife {
  id: number;
  title: string;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface StudentLifeIdResponse {
  statusCode: number;
  message: string;
  data: StudentLifeId[];
}

interface StudentLifeId {
  id: number;
  title: string;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface OverViewStudentResponse extends StudentLifeResponse {}
