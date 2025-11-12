export const logout = () => {
  localStorage.removeItem("student-info");
  localStorage.removeItem("page-index");
  window.location.href = "/login";
};
