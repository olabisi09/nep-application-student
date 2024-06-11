import { Field, FieldProps } from "formik";
import React, { ChangeEventHandler } from "react";

import styles from "./styles.module.scss";

interface ComponentProps {
  label: string;
  name: string;
  displayInput?: string;
  disabled?: boolean;
  bg?: string;
  value?: string;
  asterisk?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
  options?: React.ReactNode;
  placeholder?: string;
}

const Select: React.FC<ComponentProps> = (props) => {
  const {
    name,
    label,
    disabled,
    options,
    placeholder,
    asterisk = false,
  } = props;

  //   let inputType;

  //   switch(true) {
  //     case type === "password"
  //   }

  return (
    <Field name={name}>
      {({ field, meta }: FieldProps) => (
        <div className={styles.container}>
          <label>
            {props.asterisk === true ? (
              <span>
                {props.label}
                <sup className={styles.asterisk}>*</sup>
              </span>
            ) : (
              props.label
            )}
          </label>

          <select {...field} disabled={disabled} className={styles.select}>
            {!meta.value && <option value="">{placeholder}</option>}
            {options}
          </select>

          {meta.touched && meta.error && (
            <div className={styles.error}>{meta.error}</div>
          )}
        </div>
      )}
    </Field>
  );
};

export default Select;
