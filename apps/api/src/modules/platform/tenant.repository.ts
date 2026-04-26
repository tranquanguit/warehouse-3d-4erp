import type { TenantId } from "../../../../../packages/canonical-model/src/index";
import type { TenantRecord, TenantSummary } from "./tenant.types";

export interface TenantRepository {
  findById(tenantId: TenantId): Promise<TenantRecord | null>;
  findBySlug(slug: string): Promise<TenantRecord | null>;
  listActive(): Promise<TenantSummary[]>;
  save(tenant: TenantRecord): Promise<TenantRecord>;
}
