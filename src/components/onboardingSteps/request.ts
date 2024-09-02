import api from "../../utils/api";

export const createUpdatePersonalInfo = async (payload: FormData) => {
  return (
    await api.post("/studentlife/CreateUpdatePersonalInfo", payload, {
      headers: { "Content-Type": "multipart/form-data" },
    })
  )?.data as Response;
};

export const getCountries = async () => {
  return (await api.get("/Utilities/Utilities/GetAllCountries"))
    ?.data as CountryResponse;
};

export const getStateByCountryId = async (id: number) => {
  return (await api.get(`/Utilities/Utilities/GetStateByCountryId?id=${id}`))
    ?.data as StateResponse;
};

export const getAllMaritalStatus = async () => {
  return (await api.get("/Utilities/Utilities/GetAllMaritalStatus"))
    ?.data as MaritalStatusResponse;
};

export const createUpdateInstitution = async (payload: FormData) => {
  return (
    await api.post("/studentlife/CreateUpdateInstitution", payload, {
      headers: { "Content-Type": "multipart/form-data" },
    })
  )?.data as Response;
};