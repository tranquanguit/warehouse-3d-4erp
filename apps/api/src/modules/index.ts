import { auditLogModule } from "./audit-log";
import { dashboardModule } from "./dashboard";
import { identityAccessModule } from "./identity-access";
import { integrationAdaptersModule } from "./integration-adapters";
import { inventoryCoreModule } from "./inventory-core";
import { inventoryIngestionModule } from "./inventory-ingestion";
import { jobProcessingModule } from "./job-processing";
import { layoutDesignerModule } from "./layout-designer";
import { mappingEngineModule } from "./mapping-engine";
import { platformModule } from "./platform";
import { templateManagementModule } from "./template-management";
import { viewerProjectionModule } from "./viewer-projection";
import { warehouseCoreModule } from "./warehouse-core";
import type { ApiModuleDefinition } from "../shared/kernel/module-definition";

export const apiModules: ApiModuleDefinition[] = [
  platformModule,
  identityAccessModule,
  warehouseCoreModule,
  layoutDesignerModule,
  templateManagementModule,
  inventoryIngestionModule,
  inventoryCoreModule,
  mappingEngineModule,
  viewerProjectionModule,
  dashboardModule,
  auditLogModule,
  integrationAdaptersModule,
  jobProcessingModule,
];
