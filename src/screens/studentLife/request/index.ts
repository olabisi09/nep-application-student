import { number } from "yup";
import api from "../../../utils/api";

export const getStudentLife = async () => {
  return (await api.get("/StudentLife/studentlife/GetAllStudentLife"))
    ?.data as StudentLifeResponse;
};

export const getOverviewByStudentLifeId = async (id: number) => {
  return (
    await api.get(
      `/StudentLife/studentlife/GetOverviewByStudentLifeId?Id=${id}`
    )
  )?.data as OverViewResponse;
};

export const getSchoolSummaryByStudentLifeId = async (id: number) => {
  return (
    await api.get(
      `/StudentLife/studentlife/GetSchoolsummaryByStudentLifeId?Id=${id}`
    )
  )?.data as SchoolSummaryResponse;
};

export const getSupportGuidanceByStudentLifeId = async (id: number) => {
  return (
    await api.get(
      `/StudentLife/studentlife/GetSupportGuidanceByStudentLifeId?Id=${id}`
    )
  )?.data as SupportGuidanceResponse;
};
