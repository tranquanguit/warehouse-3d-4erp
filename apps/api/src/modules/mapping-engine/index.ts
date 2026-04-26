import type { ApiModuleDefinition } from "../../shared/kernel/module-definition";

export const mappingEngineModule: ApiModuleDefinition = {
  key: "mapping-engine",
  displayName: "Mapping Engine",
};

export * from "./mapping.types";
export * from "./mapping.contracts";
export * from "./mapping.summary";
