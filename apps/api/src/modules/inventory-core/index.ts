import type { ApiModuleDefinition } from "../../shared/kernel/module-definition";

export const inventoryCoreModule: ApiModuleDefinition = {
  key: "inventory-core",
  displayName: "Inventory Core",
};

export * from "./inventory-snapshot.types";
export * from "./inventory-snapshot.repository";
export * from "./inventory-snapshot.summary";
