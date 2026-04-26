import type { TenantId, UserId } from "../../../../../packages/canonical-model/src/index";
import type {
  TemplateLifecycleStatus,
  WarehouseTemplatePackage,
} from "../../../../../packages/template-schema/src/index";

export type TemplateId = string;
export type TemplateVersionId = string;

export interface TemplateRecord {
  id: TemplateId;
  tenantId: TenantId;
  templateKey: string;
  name: string;
  description?: string;
  activeVersionId?: TemplateVersionId;
  createdBy?: UserId;
  updatedBy?: UserId;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateVersionRecord {
  id: TemplateVersionId;
  templateId: TemplateId;
  tenantId: TenantId;
  versionNumber: number;
  status: TemplateLifecycleStatus;
  package: WarehouseTemplatePackage;
  createdBy?: UserId;
  createdAt: string;
  publishedAt?: string;
  archivedAt?: string;
  rolledBackFromVersionId?: TemplateVersionId;
}

export interface TemplateLifecycleSnapshot {
  template: TemplateRecord;
  versions: TemplateVersionRecord[];
}

export interface PublishTemplateVersionInput {
  template: TemplateRecord;
  version: TemplateVersionRecord;
  publishedAt: string;
}

export interface RollbackTemplateVersionInput {
  template: TemplateRecord;
  targetVersion: TemplateVersionRecord;
  rolledBackAt: string;
}
