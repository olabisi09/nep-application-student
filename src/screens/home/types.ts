interface Response {
  code: number;
  message: string;
  data: any;
}

export interface GetResponse extends Response {
  data: Common[];
}

export interface Common {
  id: number;
  name: string;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

export interface GetCategoriesResponse extends Response {
  data: Category[];
}

export interface Category {
  categoryCode: string;
  name: string;
  description: string;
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
  id: number;
  activeStatus: boolean;
}

export interface ProgramDataResponse {
  statusCode: number;
  message: string;
  data: ProgramData[];
}

export interface ProgramData {
  id: number;
  programTypeId: number;
  programId: number;
  categoryCode: number;
  categoryCodeName: string;
  programTypeName: string;
  program: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

export interface GetEventsResponse extends Response {
  data: Event[];
}

export interface Event {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  activeStatus: boolean;
  isDeleted: boolean;
  created: string;
  eventDate: string;
}

export interface GetFaqResponse extends Response {
  data: FaqTitle;
}

export interface FaqTitle {
  id: number;
  name: string;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

export interface GetFaqItemResponse extends Response {
  data: Faq[];
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
  faqId: number;
  activeStatus: boolean;
  isDeleted: boolean;
}

export interface GetWhyUsResponse extends Response {
  data: WhyUs[];
}

export interface WhyUs {
  id: number;
  whyId: number;
  name: string;
  description: string;
  iconUrl: string;
  activeStatus: boolean;
  isDeleted: boolean;
}