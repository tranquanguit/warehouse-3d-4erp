import type { ApiModuleDefinition } from "../../shared/kernel/module-definition";

export const layoutDesignerModule: ApiModuleDefinition = {
  key: "layout-designer",
  displayName: "Layout Designer",
};

export * from "./layout.types";
export * from "./layout.repository";
export * from "./layout.geometry";
