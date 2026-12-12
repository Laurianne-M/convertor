import type { UIStringItem } from "../../features/homepage/homepage.types.js";
import type { ReactNode } from "react";

type MainContentProps = {
  subtitle: UIStringItem[];
  error: string | null;
  children: ReactNode;
};

export function MainContent({ subtitle, error, children }: MainContentProps) {
  return (
    <main>
      {children}
      {error && <p role="alert">{error}</p>}
      <h1 className="bulle-1" id="subtitleContainer">
        {subtitle.map(({ id, label }) => (
          <span id={id} key={id}>
            {label}
          </span>
        ))}
      </h1>
    </main>
  );
}
