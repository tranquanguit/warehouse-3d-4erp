import type { ApiModuleDefinition } from "../../shared/kernel/module-definition";

export const warehouseCoreModule: ApiModuleDefinition = {
  key: "warehouse-core",
  displayName: "Warehouse Core",
};

export * from "./warehouse-hierarchy.types";
export * from "./warehouse-hierarchy.rules";
export * from "./warehouse-hierarchy.validation";
