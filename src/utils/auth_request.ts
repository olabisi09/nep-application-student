import api from "./api";

export const registerUser = async (payload: RegisterPayload) => {
  return (await api.post(`/Authorization/register`, payload))
    ?.data as RegisterResponse;
};

export const loginUser = async (payload: LoginPayload) => {
  return (await api.post(`/Authorization/login`, payload))
    ?.data as LoginResponse;
};
