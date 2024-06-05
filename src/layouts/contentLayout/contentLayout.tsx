import React from 'react';
import styles from "./styles.module.scss";

interface HeaderWithActionsProps {
  heading: string;
  paragraph?: string;
  actions: React.ReactNode;
}

const HeaderWithActions: React.FC<HeaderWithActionsProps> = ({ heading,paragraph, actions }) => {
  return (
    <main>
    <section className={styles.section}>
      {/* <div className={styles.headerContent}> */}
        <p className={styles.heading}>{heading}</p>
      {/* </div> */}
      <div className={styles.actions}>
        {actions}
      </div>
      
    </section>
            {paragraph && <p className={styles.paragraph}>{paragraph}</p>}

    </main>

    
  );
};

export default HeaderWithActions;
