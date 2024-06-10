import React, { PropsWithChildren } from "react";
import styles from "./style.module.scss";

const Card: React.FC<PropsWithChildren> = ({ children }) => {
  return <section className={styles.container}>{children}</section>;
};

export default Card;
