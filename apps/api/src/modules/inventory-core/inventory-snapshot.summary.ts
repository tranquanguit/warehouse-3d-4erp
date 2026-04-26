import type {
  BinOccupancy,
  InventorySnapshotRecord,
  StockRecord,
} from "./inventory-snapshot.types";

export function createBinOccupanciesFromStockRecords(
  snapshot: InventorySnapshotRecord,
  records: StockRecord[],
): BinOccupancy[] {
  const occupancyMap = new Map<string, BinOccupancy>();

  for (const record of records) {
    const key = `${record.warehouseCode}::${record.binCode}`;
    const existing = occupancyMap.get(key);

    if (!existing) {
      occupancyMap.set(key, {
        snapshotId: snapshot.id,
        warehouseCode: record.warehouseCode,
        binCode: record.binCode,
        totalQuantity: record.quantity,
        blockedQuantity: record.blockedQuantity,
        reservedQuantity: record.reservedQuantity,
        capacityUnits: record.capacityUnits,
        stockRecordCount: 1,
      });
      continue;
    }

    existing.totalQuantity += record.quantity;
    existing.blockedQuantity += record.blockedQuantity;
    existing.reservedQuantity += record.reservedQuantity;
    existing.stockRecordCount += 1;
    existing.capacityUnits ??= record.capacityUnits;
  }

  return [...occupancyMap.values()];
}

export function isSnapshotCurrent(
  snapshot: InventorySnapshotRecord,
): boolean {
  return snapshot.isCurrent;
}

export function hasBlockedOrReservedStock(record: StockRecord): boolean {
  return record.blockedQuantity > 0 || record.reservedQuantity > 0;
}
