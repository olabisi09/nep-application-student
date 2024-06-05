import React from 'react';
import styles from "./styles.module.scss";

interface HeaderWithActionsProps {
  actions: React.ReactNode;
}

const FooterLayout: React.FC<HeaderWithActionsProps> = ({actions }) => {
  return (
    <main>
    <section className={styles.section}>
  
      <div className={styles.actions}>
        {actions}
      </div>
      
    </section>

    </main>

    
  );
};

export default FooterLayout;
