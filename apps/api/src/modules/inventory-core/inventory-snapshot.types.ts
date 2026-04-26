import type { TenantId, UserId } from "../../../../../packages/canonical-model/src/index";
import type { StockStatus } from "../../../../../packages/import-schemas/src/index";

export type InventorySnapshotId = string;
export type StockRecordId = string;

export interface InventorySnapshotRecord {
  id: InventorySnapshotId;
  tenantId: TenantId;
  warehouseCode: string;
  importBatchId?: string;
  capturedAt: string;
  isCurrent: boolean;
  createdBy?: UserId;
  createdAt: string;
}

export interface StockRecord {
  id: StockRecordId;
  snapshotId: InventorySnapshotId;
  tenantId: TenantId;
  warehouseCode: string;
  binCode: string;
  sku: string;
  quantity: number;
  unitOfMeasure?: string;
  blockedQuantity: number;
  reservedQuantity: number;
  stockStatus: StockStatus;
  capacityUnits?: number;
  externalRowId?: string;
}

export interface BinOccupancy {
  snapshotId: InventorySnapshotId;
  warehouseCode: string;
  binCode: string;
  totalQuantity: number;
  blockedQuantity: number;
  reservedQuantity: number;
  capacityUnits?: number;
  stockRecordCount: number;
}

export interface InventorySnapshotAggregate {
  snapshot: InventorySnapshotRecord;
  stockRecords: StockRecord[];
  occupancies: BinOccupancy[];
}
