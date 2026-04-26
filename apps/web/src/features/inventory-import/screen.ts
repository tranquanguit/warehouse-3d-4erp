export interface InventoryImportScreenModel {
  featureKey: "inventory-import";
  title: "Inventory Import";
  description: string;
}

export function createInventoryImportScreenModel(): InventoryImportScreenModel {
  return {
    featureKey: "inventory-import",
    title: "Inventory Import",
    description: "Placeholder entry for Excel upload, API push monitoring, and import history.",
  };
}
