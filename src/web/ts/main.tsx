import { createRoot } from "react-dom/client";
import { HomePage } from "./components/pages/HomePage/HomePage.js";
import { ServiceContainerImpl } from "./services/ServiceContainer/ServiceContainerImpl.js";

function main(): void {
  const container = new ServiceContainerImpl();
  const appRoot = document.getElementById("app");
  if (!appRoot) throw new Error("App root element is missing");

  createRoot(appRoot).render(<HomePage container={container} />);
}

main();