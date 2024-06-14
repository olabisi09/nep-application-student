import { FieldHookConfig, useField } from "formik";
import styles from "./checkbox.module.scss";

interface CheckboxProps extends React.HTMLAttributes<HTMLInputElement> {
  label: string;
}

const Checkbox: React.FC<CheckboxProps & FieldHookConfig<string> & any> = ({
  label,
  ...rest
}) => {
  const [field] = useField(rest);

  return (
    <div className={styles.checkAndLabel}>
      <input className={styles.check} {...field} type="checkbox" />
      <label className={styles.label}>{label}</label>
    </div>
  );
};

export default Checkbox;
