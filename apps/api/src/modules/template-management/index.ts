import type { ApiModuleDefinition } from "../../shared/kernel/module-definition";

export const templateManagementModule: ApiModuleDefinition = {
  key: "template-management",
  displayName: "Template Management",
};

export * from "./template.types";
export * from "./template.repository";
export * from "./template.lifecycle";
