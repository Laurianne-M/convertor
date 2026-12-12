import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { SwapButton } from "./SwapButton.js";

describe("SwapButton", () => {
  test("renders the swap icon inside its styled row", () => {
    const markup = renderToStaticMarkup(<SwapButton />);

    expect(markup).toContain("class=\"swap-row\"");
    expect(markup).toContain("class=\"swap-btn\"");
    expect(markup).toContain("swap_vert");
  });
});
