import { describe, expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { ZStack } from "./ZStack.js";
import styles from "./ZStack.module.scss";

describe("ZStack", () => {
  test("stacks any number of children in their declared order", () => {
    const markup = renderToStaticMarkup(
      <ZStack>
        <div>background</div>
        <main>content</main>
        <aside>overlay</aside>
      </ZStack>
    );

    expect(markup).toContain(`<div class="${styles.stack}">`);
    expect(markup).toContain(
      `<div class="${styles.layer}" style="z-index:0"><div>background</div></div>`
    );
    expect(markup).toContain(
      `<div class="${styles.layer}" style="z-index:1"><main>content</main></div>`
    );
    expect(markup).toContain(
      `<div class="${styles.layer}" style="z-index:2"><aside>overlay</aside></div>`
    );
  });
});
