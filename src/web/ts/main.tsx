import { createRoot } from "react-dom/client";
import { App } from "./components/App/App.js";
import { ServiceContainerImpl } from "./services/ServiceContainer/ServiceContainerImpl.js";

export function main(): void {
  const container = new ServiceContainerImpl();
  const appRoot = document.getElementById("app");
  if (!appRoot) throw new Error("App root element is missing");

  createRoot(appRoot).render(<App container={container} />);
}

main();