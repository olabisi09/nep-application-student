import api from "../../utils/api";

export const createUpdatePersonalInfo = async (payload: FormData) => {
  return (
    await api.post(
      "/StudentInfo/StudentInfo/CreateUpdatePersonalInfo",
      payload,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    )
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
    await api.post(
      "/StudentInfo/StudentInfo/CreateUpdateInstitution",
      payload,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    )
  )?.data as Response;
};

export const getInstitutionByApplicantId = async (id: string) => {
  return (
    await api.get(
      `/StudentInfo/StudentInfo/GetInstitutionByApplicantId?Id=${id}`
    )
  )?.data as InstitutionResponse;
};

export const getWorkHistoryByApplicantId = async (id: string) => {
  return (
    await api.get(
      `/StudentInfo/StudentInfo/GetWorkHistoryByApplicantId?Id=${id}`
    )
  )?.data as InstitutionResponse;
};

export const createUpdateWorkHistory = async (payload: FormData) => {
  return (
    await api.post(
      "/StudentInfo/StudentInfo/CreateUpdateWorkHistory",
      payload,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    )
  )?.data as Response;
};


export const getAllDisability = async () => {
  return (await api.get(`/Utilities/Utilities/GetAllDisability`))
    ?.data as DisabilityResponse;
};

// export const getAllReligion = async () => {
//   return (await api.get(``))
//     ?.data as ReligionResponse;
// };