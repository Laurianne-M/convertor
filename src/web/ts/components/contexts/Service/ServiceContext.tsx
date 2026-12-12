import { createContext, useContext, type ReactNode } from "react";
import type { ServiceContainer } from "../../../services/ServiceContainer/ServiceContainer.js";

type ServiceProviderProps = {
  container: ServiceContainer;
  children: ReactNode;
};

const ServiceContext = createContext<ServiceContainer | undefined>(undefined);

export function ServiceProvider({ container, children }: ServiceProviderProps) {
  return (
    <ServiceContext.Provider value={container}>
      {children}
    </ServiceContext.Provider>
  );
}

export function useServiceContext(): ServiceContainer {
  const services = useContext(ServiceContext);
  if (!services) {
    throw new Error("useServiceContext must be used within a ServiceProvider");
  }

  return services;
}
