export const getProgramType = (type: string, query: string) => {
  if (type?.toLowerCase()?.includes(query)) {
    return true;
  } else {
    return false;
  }
};
