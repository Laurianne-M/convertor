import styles from "./Background.module.scss";

export function Background() {
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={`${styles.glow} ${styles.primaryGlow}`} />
      <div className={`${styles.glow} ${styles.secondaryGlow}`} />
    </div>
  );
}
