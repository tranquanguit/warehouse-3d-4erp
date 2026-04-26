import type { TenantId } from "../../../../../packages/canonical-model/src/index";
import type {
  ImportBatchId,
  ImportRowId,
  InventoryImportBatchRecord,
  InventoryImportBatchSnapshot,
  InventoryImportRowRecord,
} from "./inventory-import.types";

export interface InventoryImportBatchRepository {
  findById(batchId: ImportBatchId): Promise<InventoryImportBatchRecord | null>;
  listByTenant(tenantId: TenantId): Promise<InventoryImportBatchRecord[]>;
  save(batch: InventoryImportBatchRecord): Promise<InventoryImportBatchRecord>;
}

export interface InventoryImportRowRepository {
  findById(rowId: ImportRowId): Promise<InventoryImportRowRecord | null>;
  listByBatch(batchId: ImportBatchId): Promise<InventoryImportRowRecord[]>;
  save(row: InventoryImportRowRecord): Promise<InventoryImportRowRecord>;
}

export interface InventoryImportSnapshotRepository {
  loadSnapshot(batchId: ImportBatchId): Promise<InventoryImportBatchSnapshot | null>;
}
