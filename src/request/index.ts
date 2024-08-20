

export const getOverviewByStudentLifeId = async () => {
  return (await api.get("/ReadMore/GetAllAcademicSessions"))
    ?.data as AboutUs;
};