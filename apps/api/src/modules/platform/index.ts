import type { ApiModuleDefinition } from "../../shared/kernel/module-definition";

export const platformModule: ApiModuleDefinition = {
  key: "platform",
  displayName: "Platform",
};

export * from "./tenant.types";
export * from "./tenant.repository";
