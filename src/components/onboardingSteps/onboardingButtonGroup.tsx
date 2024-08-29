import { FC } from "react";
import { Button } from "../../custom";
import styles from "./styles.module.scss";

interface ComponentProps {
    onClick: () => void;
}

const OnboardingButtonGroup: FC<ComponentProps> = ({ onClick }) => {
  return (
    <div className={styles.buttonGroup}>
      <Button type="button" onClick={onClick} text="Previous" />
      <Button type="submit" text="Save & Continue" />
    </div>
  );
};

export default OnboardingButtonGroup;
