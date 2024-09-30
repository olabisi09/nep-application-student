import { FC } from "react";
import { Button } from "../../custom";
import styles from "./styles.module.scss";

interface ComponentProps {
  onClick: () => void;
  isLoading?: boolean;
  isEdit?: boolean | undefined;
  isPrevButton?: boolean;
  onNextClick?: () => void;
  isReview?: boolean;
  type?: "submit" | "button";
  backButtonText?: string;
}

const OnboardingButtonGroup: FC<ComponentProps> = ({
  isLoading,
  onClick,
  isPrevButton = true,
  isEdit,
  isReview,
  onNextClick,
  backButtonText="Previous",
  type="button",
}) => {
  return (
    <div className={styles.buttonGroup}>
      {isPrevButton && (
        <Button type="button" onClick={onClick} text={backButtonText} />
      )}
      <Button
        type={type}
        text={isEdit ? "Edit" : isReview ? "Proceed to payment" : "Save & Continue"}
        isLoading={isLoading}
        onClick={onNextClick}
      />
    </div>
  );
};

export default OnboardingButtonGroup;
