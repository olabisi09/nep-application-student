import styles from "./styles.module.scss";

const Review = () => {
  return (
    <div>
      <section className={styles.section}>
        <h2>Review</h2>
        <p>Please review your information before you proceed</p>
      </section>

      <section>
        <div>
          <span>
            <h3>1.</h3>
            <h3>Bio-data</h3>
          </span>
        </div>
      </section>
    </div>
  );
};

export default Review;
