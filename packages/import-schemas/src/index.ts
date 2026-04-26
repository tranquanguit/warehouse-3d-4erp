export const IMPORT_SCHEMA_VERSION = "1.0.0";

export type ImportSourceType = "excel" | "push-api";
export type ImportEntityType = "inventory" | "layout";
export type StockStatus = "available" | "blocked" | "reserved";

export interface ImportBatchMetadata {
  schemaVersion: string;
  sourceType: ImportSourceType;
  entityType: ImportEntityType;
  importedAt: string;
  importedBy?: string;
  correlationId?: string;
}

export interface InventoryImportRow {
  warehouseCode: string;
  binCode: string;
  sku: string;
  quantity: number;
  unitOfMeasure?: string;
  capacityUnits?: number;
  blockedQuantity?: number;
  reservedQuantity?: number;
  stockStatus?: StockStatus;
  snapshotAt?: string;
  externalRowId?: string;
}

export interface InventoryExcelImport {
  metadata: ImportBatchMetadata;
  rows: InventoryImportRow[];
}

export interface PushApiInventoryPayload {
  metadata: ImportBatchMetadata;
  rows: InventoryImportRow[];
}

export interface LayoutImportRow {
  siteCode: string;
  warehouseCode: string;
  zoneCode: string;
  rackCode: string;
  levelCode: string;
  binCode: string;
  width?: number;
  depth?: number;
  height?: number;
  x?: number;
  y?: number;
  z?: number;
  rotationZ?: number;
  capacityUnits?: number;
  isBlocked?: boolean;
}

export interface LayoutExcelImport {
  metadata: ImportBatchMetadata;
  rows: LayoutImportRow[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isStockStatus(value: unknown): value is StockStatus {
  return (
    value === "available" || value === "blocked" || value === "reserved"
  );
}

function isImportSourceType(value: unknown): value is ImportSourceType {
  return value === "excel" || value === "push-api";
}

function isImportEntityType(value: unknown): value is ImportEntityType {
  return value === "inventory" || value === "layout";
}

export function isImportBatchMetadata(
  value: unknown,
): value is ImportBatchMetadata {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.schemaVersion) &&
    isImportSourceType(value.sourceType) &&
    isImportEntityType(value.entityType) &&
    isNonEmptyString(value.importedAt) &&
    (value.importedBy === undefined || isNonEmptyString(value.importedBy)) &&
    (value.correlationId === undefined || isNonEmptyString(value.correlationId))
  );
}

export function isInventoryImportRow(
  value: unknown,
): value is InventoryImportRow {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.warehouseCode) &&
    isNonEmptyString(value.binCode) &&
    isNonEmptyString(value.sku) &&
    isFiniteNumber(value.quantity) &&
    (value.unitOfMeasure === undefined || isNonEmptyString(value.unitOfMeasure)) &&
    (value.capacityUnits === undefined || isFiniteNumber(value.capacityUnits)) &&
    (value.blockedQuantity === undefined ||
      isFiniteNumber(value.blockedQuantity)) &&
    (value.reservedQuantity === undefined ||
      isFiniteNumber(value.reservedQuantity)) &&
    (value.stockStatus === undefined || isStockStatus(value.stockStatus)) &&
    (value.snapshotAt === undefined || isNonEmptyString(value.snapshotAt)) &&
    (value.externalRowId === undefined || isNonEmptyString(value.externalRowId))
  );
}

export function isInventoryExcelImport(
  value: unknown,
): value is InventoryExcelImport {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isImportBatchMetadata(value.metadata) &&
    value.metadata.sourceType === "excel" &&
    value.metadata.entityType === "inventory" &&
    Array.isArray(value.rows) &&
    value.rows.every(isInventoryImportRow)
  );
}

export function isPushApiInventoryPayload(
  value: unknown,
): value is PushApiInventoryPayload {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isImportBatchMetadata(value.metadata) &&
    value.metadata.sourceType === "push-api" &&
    value.metadata.entityType === "inventory" &&
    Array.isArray(value.rows) &&
    value.rows.every(isInventoryImportRow)
  );
}

export function isLayoutImportRow(value: unknown): value is LayoutImportRow {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.siteCode) &&
    isNonEmptyString(value.warehouseCode) &&
    isNonEmptyString(value.zoneCode) &&
    isNonEmptyString(value.rackCode) &&
    isNonEmptyString(value.levelCode) &&
    isNonEmptyString(value.binCode) &&
    (value.width === undefined || isFiniteNumber(value.width)) &&
    (value.depth === undefined || isFiniteNumber(value.depth)) &&
    (value.height === undefined || isFiniteNumber(value.height)) &&
    (value.x === undefined || isFiniteNumber(value.x)) &&
    (value.y === undefined || isFiniteNumber(value.y)) &&
    (value.z === undefined || isFiniteNumber(value.z)) &&
    (value.rotationZ === undefined || isFiniteNumber(value.rotationZ)) &&
    (value.capacityUnits === undefined || isFiniteNumber(value.capacityUnits)) &&
    (value.isBlocked === undefined || typeof value.isBlocked === "boolean")
  );
}

export function isLayoutExcelImport(value: unknown): value is LayoutExcelImport {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isImportBatchMetadata(value.metadata) &&
    value.metadata.sourceType === "excel" &&
    value.metadata.entityType === "layout" &&
    Array.isArray(value.rows) &&
    value.rows.every(isLayoutImportRow)
  );
}
