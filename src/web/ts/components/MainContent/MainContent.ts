import type { UIStringItem } from "../../features/homepage/homepage.types.js";
import { Converter } from "../Converter/Converter.js";

type MainContentProps = {
  subtitle: UIStringItem[];
};

export function MainContent({ subtitle }: MainContentProps): HTMLElement {
  const main = document.createElement("main");
  const title = document.createElement("h1");
  title.className = "bulle-1";
  title.id = "subtitleContainer";
  subtitle.forEach(({ id, label }) => {
    const text = document.createElement("span");
    text.id = id;
    text.textContent = label;
    title.appendChild(text);
  });

  main.append(Converter(), title);
  return main;
}
