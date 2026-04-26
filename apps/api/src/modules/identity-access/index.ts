import type { ApiModuleDefinition } from "../../shared/kernel/module-definition";

export const identityAccessModule: ApiModuleDefinition = {
  key: "identity-access",
  displayName: "Identity Access",
};

export * from "./access.types";
export * from "./access.repository";
