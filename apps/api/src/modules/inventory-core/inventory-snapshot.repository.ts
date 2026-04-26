import type { TenantId } from "../../../../../packages/canonical-model/src/index";
import type {
  BinOccupancy,
  InventorySnapshotAggregate,
  InventorySnapshotId,
  InventorySnapshotRecord,
  StockRecord,
  StockRecordId,
} from "./inventory-snapshot.types";

export interface InventorySnapshotRepository {
  findById(snapshotId: InventorySnapshotId): Promise<InventorySnapshotRecord | null>;
  findCurrentByWarehouse(
    tenantId: TenantId,
    warehouseCode: string,
  ): Promise<InventorySnapshotRecord | null>;
  listByWarehouse(
    tenantId: TenantId,
    warehouseCode: string,
  ): Promise<InventorySnapshotRecord[]>;
  save(snapshot: InventorySnapshotRecord): Promise<InventorySnapshotRecord>;
}

export interface StockRecordRepository {
  findById(stockRecordId: StockRecordId): Promise<StockRecord | null>;
  listBySnapshot(snapshotId: InventorySnapshotId): Promise<StockRecord[]>;
  save(record: StockRecord): Promise<StockRecord>;
}

export interface BinOccupancyRepository {
  listBySnapshot(snapshotId: InventorySnapshotId): Promise<BinOccupancy[]>;
  save(occupancy: BinOccupancy): Promise<BinOccupancy>;
}

export interface InventorySnapshotAggregateRepository {
  loadAggregate(
    snapshotId: InventorySnapshotId,
  ): Promise<InventorySnapshotAggregate | null>;
}
