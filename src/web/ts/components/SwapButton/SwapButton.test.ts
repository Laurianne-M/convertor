import { describe, expect, test } from "vitest";
import { SwapButton } from "./SwapButton.js";

describe("SwapButton", () => {
  test("renders the swap icon inside its styled row", () => {
    const row = SwapButton();

    expect(row.className).toBe("swap-row");
    expect(row.querySelector(".swap-btn .material-icons")?.textContent).toBe("swap_vert");
  });
});
