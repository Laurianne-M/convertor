import { Children, type ReactNode } from "react";
import styles from "./ZStack.module.scss";

type ZStackProps = {
  children: ReactNode;
};

export function ZStack({ children }: ZStackProps) {
  return (
    <div className={styles.stack}>
      {Children.map(children, (child, index) => (
        <div className={styles.layer} style={{ zIndex: index }}>
          {child}
        </div>
      ))}
    </div>
  );
}
