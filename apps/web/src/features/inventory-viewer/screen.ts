export interface InventoryViewerScreenModel {
  featureKey: "inventory-viewer";
  title: "Inventory Viewer";
  description: string;
}

export function createInventoryViewerScreenModel(): InventoryViewerScreenModel {
  return {
    featureKey: "inventory-viewer",
    title: "Inventory Viewer",
    description: "Placeholder entry for 2.5D warehouse scene, drill-down, and bin inspection.",
  };
}
