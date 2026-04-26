import type { TenantId } from "../../../../../packages/canonical-model/src/index";
import type {
  TemplateId,
  TemplateLifecycleSnapshot,
  TemplateRecord,
  TemplateVersionId,
  TemplateVersionRecord,
} from "./template.types";

export interface TemplateRepository {
  findById(templateId: TemplateId): Promise<TemplateRecord | null>;
  findByTenantAndKey(
    tenantId: TenantId,
    templateKey: string,
  ): Promise<TemplateRecord | null>;
  save(template: TemplateRecord): Promise<TemplateRecord>;
}

export interface TemplateVersionRepository {
  findById(versionId: TemplateVersionId): Promise<TemplateVersionRecord | null>;
  listByTemplate(templateId: TemplateId): Promise<TemplateVersionRecord[]>;
  save(version: TemplateVersionRecord): Promise<TemplateVersionRecord>;
}

export interface TemplateLifecycleRepository {
  loadSnapshot(templateId: TemplateId): Promise<TemplateLifecycleSnapshot | null>;
}
