import {
  createAuthScreenModel,
  type AuthScreenModel,
} from "./auth/screen";
import {
  createDashboardScreenModel,
  type DashboardScreenModel,
} from "./dashboard/screen";
import {
  createInventoryImportScreenModel,
  type InventoryImportScreenModel,
} from "./inventory-import/screen";
import {
  createInventoryViewerScreenModel,
  type InventoryViewerScreenModel,
} from "./inventory-viewer/screen";
import {
  createSettingsIntegrationsScreenModel,
  type SettingsIntegrationsScreenModel,
} from "./settings-integrations/screen";
import {
  createTemplateManagerScreenModel,
  type TemplateManagerScreenModel,
} from "./template-manager/screen";
import {
  createTenantAdminScreenModel,
  type TenantAdminScreenModel,
} from "./tenant-admin/screen";
import {
  createWarehouseDesignerScreenModel,
  type WarehouseDesignerScreenModel,
} from "./warehouse-designer/screen";

export type FeatureScreenModel =
  | AuthScreenModel
  | TenantAdminScreenModel
  | WarehouseDesignerScreenModel
  | TemplateManagerScreenModel
  | InventoryImportScreenModel
  | InventoryViewerScreenModel
  | DashboardScreenModel
  | SettingsIntegrationsScreenModel;

export const featureScreens: FeatureScreenModel[] = [
  createAuthScreenModel(),
  createTenantAdminScreenModel(),
  createWarehouseDesignerScreenModel(),
  createTemplateManagerScreenModel(),
  createInventoryImportScreenModel(),
  createInventoryViewerScreenModel(),
  createDashboardScreenModel(),
  createSettingsIntegrationsScreenModel(),
];
