import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Background } from "./Background.js";
import styles from "./Background.module.scss";

describe("Background", () => {
  test("renders decorative background layers hidden from assistive technology", () => {
    const markup = renderToStaticMarkup(<Background />);

    expect(markup).toContain(`class="${styles.background}" aria-hidden="true"`);
    expect(markup).toContain(`class="${styles.glow} ${styles.primaryGlow}"`);
    expect(markup).toContain(`class="${styles.glow} ${styles.secondaryGlow}"`);
  });
});
