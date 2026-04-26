export interface WarehouseDesignerScreenModel {
  featureKey: "warehouse-designer";
  title: "Warehouse Designer";
  description: string;
}

export function createWarehouseDesignerScreenModel(): WarehouseDesignerScreenModel {
  return {
    featureKey: "warehouse-designer",
    title: "Warehouse Designer",
    description: "Placeholder entry for layout editing, generators, and spatial tools.",
  };
}
