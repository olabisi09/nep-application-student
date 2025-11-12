import { useAtomValue } from "jotai";
import { userAtom } from "../utils/store";

export const useApplicationPeriod = () => {
  const user = useAtomValue(userAtom);

  const shouldPayLateApplicationFee =
    user?.amount === user?.lateApplicationAmount;
  const lateApplicationFee =
    (user?.lateApplicationAmount ?? 0) - (user?.earlyApplicationAmount ?? 0);

  const isApplicationPeriodActive = () => {
    const currentDate = new Date();
    const applicationStartDate = new Date(user?.applicationStartDate || "");
    const applicationEndDate = new Date(user?.applicationEndDate || "");
    return (
      currentDate >= applicationStartDate && currentDate <= applicationEndDate
    );
  };
  const isLateApplicationPeriod = () => {
    const currentDate = new Date();
    const lateApplicationStartDate = new Date(
      user?.lateApplicationStartDate || ""
    );
    const lateApplicationEndDate = new Date(user?.lateApplicationEndDate || "");
    return (
      currentDate >= lateApplicationStartDate &&
      currentDate <= lateApplicationEndDate
    );
  };
  return {
    isApplicationPeriodActive,
    isLateApplicationPeriod,
    shouldPayLateApplicationFee,
    lateApplicationFee,
  };
};
