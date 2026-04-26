export interface AppRouteDefinition {
  key: string;
  path: string;
  title: string;
  featureKey: string;
}

export const appRoutes: AppRouteDefinition[] = [
  {
    key: "auth",
    path: "/auth",
    title: "Authentication",
    featureKey: "auth",
  },
  {
    key: "tenant-admin",
    path: "/tenant-admin",
    title: "Tenant Administration",
    featureKey: "tenant-admin",
  },
  {
    key: "warehouse-designer",
    path: "/warehouse-designer",
    title: "Warehouse Designer",
    featureKey: "warehouse-designer",
  },
  {
    key: "template-manager",
    path: "/template-manager",
    title: "Template Manager",
    featureKey: "template-manager",
  },
  {
    key: "inventory-import",
    path: "/inventory-import",
    title: "Inventory Import",
    featureKey: "inventory-import",
  },
  {
    key: "inventory-viewer",
    path: "/inventory-viewer",
    title: "Inventory Viewer",
    featureKey: "inventory-viewer",
  },
  {
    key: "dashboard",
    path: "/dashboard",
    title: "Dashboard",
    featureKey: "dashboard",
  },
  {
    key: "settings-integrations",
    path: "/settings-integrations",
    title: "Settings and Integrations",
    featureKey: "settings-integrations",
  },
];
