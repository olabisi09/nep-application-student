import api from "../utils/api";

export const getOverviewByStudentLifeId = async (Id: number) => {
  return (
    await api.get(
      `/StudentLife/studentlife/GetOverviewByStudentLifeId?Id?Id=${Id}`
    )
  )?.data as OverViewStudentResponse;
};

export const getStudentLife = async () => {
  return (await api.get("/StudentLife/studentlife/GetAllStudentLife"))
    ?.data as StudentLifeResponse;
};

// /StudentLife/studentlife/GetCampusExperienceByStudentLifeId?Id=${studentLifeId}
