import type { TenantId, UserId } from "../../../../../packages/canonical-model/src/index";
import type {
  ImportBatchMetadata,
  ImportEntityType,
  ImportSourceType,
  InventoryImportRow,
  LayoutImportRow,
} from "../../../../../packages/import-schemas/src/index";

export type ImportBatchId = string;
export type ImportRowId = string;
export type ImportBatchStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed";
export type ImportRowStatus = "pending" | "validated" | "rejected";

export interface InventoryImportBatchRecord {
  id: ImportBatchId;
  tenantId: TenantId;
  sourceType: ImportSourceType;
  entityType: ImportEntityType;
  status: ImportBatchStatus;
  metadata: ImportBatchMetadata;
  totalRows: number;
  validRows: number;
  rejectedRows: number;
  createdBy?: UserId;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  errorMessage?: string;
}

export interface InventoryImportRowRecord {
  id: ImportRowId;
  batchId: ImportBatchId;
  tenantId: TenantId;
  rowNumber: number;
  status: ImportRowStatus;
  inventoryRow?: InventoryImportRow;
  layoutRow?: LayoutImportRow;
  validationErrors: string[];
  rawPayload?: Record<string, unknown>;
}

export interface InventoryImportBatchSnapshot {
  batch: InventoryImportBatchRecord;
  rows: InventoryImportRowRecord[];
}
