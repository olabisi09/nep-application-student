interface Response {
  code: number;
  message: string;
  data: any;
}

interface GetResponse extends Response {
  data: Common[];
}

interface Common {
  id: number;
  name: string;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface GetCategoriesResponse extends Response {
  data: Category[];
}

interface Category {
  categoryCode: string;
  name: string;
  description: string;
  id: number;
  created: string;
  createdBy: null;
  activeStatus: boolean;
}

interface GetProgramsResponse extends Response {
  data: Program[];
}

interface Program {
  categoryCode: string;
  programTypeCode: string;
  programCategoryCode: any;
  code: string;
  name: string;
  id: number;
  activeStatus: boolean;
}

interface ProgramDataResponse {
  statusCode: number;
  message: string;
  data: ProgramData[];
}

interface ProgramData {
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

interface GetEventsResponse extends Response {
  data: Event[];
}

interface Event {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  activeStatus: boolean;
  isDeleted: boolean;
  created: string;
  eventDate: string;
}

interface GetFaqResponse extends Response {
  data: FaqTitle;
}

interface FaqTitle {
  id: number;
  name: string;
  description: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface GetFaqItemResponse extends Response {
  data: Faq[];
}

interface Faq {
  id: number;
  question: string;
  answer: string;
  faqId: number;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface GetWhyUsResponse extends Response {
  data: WhyUs[];
}

interface WhyUs {
  id: number;
  whyId: number;
  name: string;
  description: string;
  iconUrl: string;
  activeStatus: boolean;
  isDeleted: boolean;
}

interface ExploreResponse {
  statusCode: number;
  message: string;
  data: Explore[];
}

interface Explore {
  id: number;
  title: string;
  description: string;
  isActive: boolean;
}