import { atomWithStorage } from "jotai/utils";

const defaultUser = localStorage.getItem("student-info");

export const userAtom = atomWithStorage<UserData | undefined>(
  "student-info",
  JSON.parse(defaultUser!) ?? undefined
);

// const pageIndex = localStorage.getItem("page-index") ?? '1';
export const pageIndexAtom = atomWithStorage<number>(
  "page-index",
  parseInt(localStorage.getItem("page-index") || "1")
);

const profileImg = localStorage.getItem("profile-img");
export const profileImgAtom = atomWithStorage("profile-img", profileImg);
