import { Field, FieldProps } from "formik";
import React, { ChangeEventHandler } from "react";

import styles from "./style.module.scss";

interface ComponentProps {
  label: string;
  name: string;
  placeholder?: string;
  displayInput?: string;
  disabled?: boolean;
  bg?: string;
  type?: string;
  value?: string;
  asterisk?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
  isRow?: boolean;
}

const Input: React.FC<ComponentProps> = (props) => {
  const {
    name,
    label,
    disabled,
    type,
    placeholder,
    isRow,
    asterisk = false,
  } = props;

  const inputType = ["text", "textarea"];

  let inputClassName: string;

  switch (true) {
    case isRow:
      inputClassName = styles.input;
      break;
    // case type === inputType[0]:
    //   inputClassName = styles.password;
    //   break;
    // case type === inputType[1]:
    //   inputClassName = styles.textarea;
    //   break;
    default:
      inputClassName = styles.inputTwo;
      break;
  }

  return (
    <Field name={name}>
      {({ field, meta }: FieldProps) => (
        <div>
          <div className={isRow ? styles.loginContainer : ""}>
            <label className={styles.label}>
              {props.asterisk === true ? (
                <span>
                  {props.label}
                  <sup className={styles.asterisk}>*</sup>
                </span>
              ) : (
                props.label
              )}
            </label>

            <div className={styles.wrapper}>
              {type !== inputType[1] && (
                <input
                  {...field}
                  type={type}
                  placeholder={placeholder}
                  disabled={disabled}
                  className={inputClassName}
                />
              )}

              {type === inputType[1] && (
                <textarea
                  className={styles.inputTwo}
                  {...field}
                  placeholder={placeholder}
                  rows={4}
                  // style={{
                  //   display: "block",
                  //   width: "100%",
                  //   backgroundColor: bg ? bg : "#fff",
                  // }}
                />
              )}

              {meta.touched && meta.error && (
                <div className={styles.error}>{meta.error}</div>
              )}
            </div>
          </div>
        </div>
      )}
    </Field>
  );
};

export default Input;
