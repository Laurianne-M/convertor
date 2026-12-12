import type { UIStringItem } from "../../features/homepage/homepage.types.js";
import type { ReactNode } from "react";
import styles from "./MainContent.module.scss";

type MainContentProps = {
  subtitle: UIStringItem[];
  error: string | null;
  children: ReactNode;
};

export function MainContent({ subtitle, error, children }: MainContentProps) {
  return (
    <main className={styles.main}>
      {children}
      {error && <p role="alert">{error}</p>}
      <h1 className={styles.title} id="subtitleContainer">
        {subtitle.map(({ id, label }) => (
          <span id={id} key={id}>
            {label}
          </span>
        ))}
      </h1>
    </main>
  );
}
