import type { ApiModuleDefinition } from "../../shared/kernel/module-definition";

export const inventoryIngestionModule: ApiModuleDefinition = {
  key: "inventory-ingestion",
  displayName: "Inventory Ingestion",
};

export * from "./inventory-import.types";
export * from "./inventory-import.repository";
export * from "./inventory-import.lifecycle";
