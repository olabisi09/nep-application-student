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
}
