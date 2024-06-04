import { atomWithStorage } from "jotai/utils";

export const schoolData = atomWithStorage("edu-school-data", {
  schoolName: "Kwararafa University",
  schoolLogo: "../assets/logo.svg"
})