import styles from "./SwapButton.module.scss";

export function SwapButton() {
  return (
    <div className={styles.row}>
      <div className={styles.button}>
        <span className="material-icons">swap_vert</span>
      </div>
    </div>
  );
}
