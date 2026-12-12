import { createContext, useContext, type ReactNode } from "react";
import type { EnvironmentValues } from "../../../services/Environment/EnvironmentService.js";
import { useServiceContext } from "../Service/ServiceContext.js";

type EnvironmentProviderProps = {
  children: ReactNode;
};

const EnvironmentContext = createContext<EnvironmentValues | undefined>(undefined);

export function EnvironmentProvider({ children }: EnvironmentProviderProps) {
  const { environment } = useServiceContext();

  return (
    <EnvironmentContext.Provider value={environment.getEnvironment()}>
      {children}
    </EnvironmentContext.Provider>
  );
}

export function useEnvironmentContext(): EnvironmentValues {
  const environment = useContext(EnvironmentContext);
  if (!environment) {
    throw new Error("useEnvironmentContext must be used within an EnvironmentProvider");
  }

  return environment;
}
