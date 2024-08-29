interface LoginResponse extends RegisterResponse {}

interface LoginPayload {
  email: string;
  password: string;
}
