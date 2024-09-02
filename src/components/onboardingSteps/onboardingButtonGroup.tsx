import { FC } from "react";
import { Button } from "../../custom";
import styles from "./styles.module.scss";

interface ComponentProps {
  onClick: () => void;
  isLoading: boolean;
}

const OnboardingButtonGroup: FC<ComponentProps> = ({ isLoading, onClick }) => {
  return (
    <div className={styles.buttonGroup}>
      <Button type="button" onClick={onClick} text="Previous" />
      <Button type="submit" text="Save & Continue" isLoading={isLoading} />
    </div>
  );
};

export default OnboardingButtonGroup;
