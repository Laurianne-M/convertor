import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { SwapButton } from "./SwapButton.js";
import styles from "./SwapButton.module.scss";

describe("SwapButton", () => {
  test("renders the swap icon inside its styled row", () => {
    const markup = renderToStaticMarkup(<SwapButton />);

    expect(markup).toContain(`class="${styles.row}"`);
    expect(markup).toContain(`class="${styles.button}"`);
    expect(markup).toContain("swap_vert");
  });
});
