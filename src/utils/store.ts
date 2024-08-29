import { atomWithStorage } from "jotai/utils";

const defaultUser = localStorage.getItem("student-info");

export const userAtom = atomWithStorage<UserData>(
  "student-info",
  JSON.parse(defaultUser!) ?? undefined
);
