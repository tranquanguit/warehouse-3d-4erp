import type { TenantId } from "../../../../../packages/canonical-model/src/index";

export type MappingRunId = string;
export type MappingIssueType = "unmapped" | "overload" | "blocked" | "mismatch";
export type MappingResolutionStatus = "open" | "resolved" | "ignored";

export interface MappingRunRecord {
  id: MappingRunId;
  tenantId: TenantId;
  warehouseCode: string;
  snapshotId: string;
  previousSnapshotId?: string;
  createdAt: string;
}

export interface MappingMatch {
  warehouseCode: string;
  binCode: string;
  warehouseNodeId?: string;
  layoutNodeId?: string;
  matched: boolean;
}

export interface MappingIssue {
  type: MappingIssueType;
  warehouseCode: string;
  binCode: string;
  sku?: string;
  message: string;
  resolutionStatus: MappingResolutionStatus;
}

export interface MappingResult {
  run: MappingRunRecord;
  matches: MappingMatch[];
  issues: MappingIssue[];
}

export interface ReconciliationDelta {
  warehouseCode: string;
  binCode: string;
  sku: string;
  previousQuantity: number;
  currentQuantity: number;
  quantityDelta: number;
}

export interface ReconciliationResult {
  run: MappingRunRecord;
  deltas: ReconciliationDelta[];
  issues: MappingIssue[];
}
