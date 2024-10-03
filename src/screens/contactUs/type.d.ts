interface Title {
  id: number;
  titleName: string;
  activeStatus: boolean;
  isDeleted: boolean;
}
interface TitleResponse extends Response {
  data: Title[];
}

interface ContactForm {
  id: number;
  applicantId: string;
  title: string;
  fName: string;
  lName: string;
  email: string;
  phone: string;
  message: string;
}

interface ContactFormResponse extends Response {
  data: ContactUs;
}
