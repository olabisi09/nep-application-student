interface Response {
  code: number;
  message: string;
  data: any;
}

export interface GetCategoriesResponse extends Response {
  data: Category[];
}

export interface Category {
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

export interface GetProgramsResponse extends Response {
  data: Program[];
}

export interface Program {
  categoryCode: string;
  programTypeCode: string;
  programCategoryCode: any;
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
  createdBy: any;
  activeStatus: boolean;
}